#!/usr/bin/env python3
"""
Pulls recent daily recovery & activity metrics from Garmin Connect
and uploads them to the Corner & Cut Netlify endpoint (/api/garmin).
"""

import json
import os
import sys
import time
import urllib.error
import urllib.request
from datetime import date, timedelta

from garminconnect import Garmin


def safe_call(label, fn, *args):
    try:
        return fn(*args)
    except Exception as exc:
        print(f"[warn] {label} failed: {exc}")
        return None


def extract_day(api, date_str):
    stats = safe_call(f"stats {date_str}", api.get_stats, date_str) or {}
    sleep = safe_call(f"sleep {date_str}", api.get_sleep_data, date_str) or {}
    hrv = safe_call(f"hrv {date_str}", api.get_hrv_data, date_str) or {}
    activities = safe_call(
        f"activities {date_str}", api.get_activities_by_date, date_str, date_str
    ) or []

    entry = {"source": "garmin"}

    # Sleep
    sleep_dto = sleep.get("dailySleepDTO") if isinstance(sleep, dict) else None
    if isinstance(sleep_dto, dict):
        sleep_sec = sleep_dto.get("sleepTimeSeconds")
        if sleep_sec:
            entry["sleepSec"] = int(sleep_sec)
        for src_k, dst_k in (
            ("deepSleepSeconds", "deepSec"),
            ("remSleepSeconds", "remSec"),
            ("lightSleepSeconds", "lightSec"),
        ):
            if sleep_dto.get(src_k) is not None:
                entry[dst_k] = int(sleep_dto[src_k])
        scores = sleep_dto.get("sleepScores") or {}
        overall = scores.get("overall") if isinstance(scores, dict) else None
        if isinstance(overall, dict) and overall.get("value") is not None:
            entry["sleepScore"] = int(overall["value"])
    if "sleepSec" not in entry and isinstance(stats, dict) and stats.get("sleepingSeconds"):
        entry["sleepSec"] = int(stats["sleepingSeconds"])

    # Body Battery, Resting HR, Steps, Active Calories, Stress
    if isinstance(stats, dict):
        field_map = {
            "bodyBatteryMostRecentValue": "bodyBatteryNow",
            "bodyBatteryHighestValue": "bodyBatteryHigh",
            "bodyBatteryLowestValue": "bodyBatteryLow",
            "bodyBatteryChargedValue": "bodyBatteryCharged",
            "restingHeartRate": "rhr",
            "lastSevenDaysAvgRestingHeartRate": "rhr7dAvg",
            "totalSteps": "steps",
            "activeKilocalories": "activeKcal",
            "averageStressLevel": "stressAvg",
        }
        for src_k, dst_k in field_map.items():
            val = stats.get(src_k)
            if val is not None and val != -1:
                try:
                    entry[dst_k] = int(round(float(val)))
                except (TypeError, ValueError):
                    pass

    # HRV
    hrv_summary = hrv.get("hrvSummary") if isinstance(hrv, dict) else None
    if isinstance(hrv_summary, dict):
        if hrv_summary.get("lastNightAvg") is not None:
            entry["hrvLastNight"] = int(round(float(hrv_summary["lastNightAvg"])))
        if hrv_summary.get("weeklyAvg") is not None:
            entry["hrvWeeklyAvg"] = int(round(float(hrv_summary["weeklyAvg"])))
        if hrv_summary.get("status"):
            entry["hrvStatus"] = str(hrv_summary["status"])
        baseline = hrv_summary.get("baseline") or {}
        if isinstance(baseline, dict):
            if baseline.get("balancedLow") is not None:
                entry["hrvBaseLow"] = int(round(float(baseline["balancedLow"])))
            if baseline.get("balancedUpper") is not None:
                entry["hrvBaseHigh"] = int(round(float(baseline["balancedUpper"])))

    # Activities summary (e.g. "Walk 32m, Strength 28m")
    if isinstance(activities, list) and activities:
        act_names = []
        for a in activities[:4]:
            if not isinstance(a, dict):
                continue
            name = a.get("activityName") or (a.get("activityType") or {}).get("typeKey") or "Workout"
            dur_min = int(round(float(a.get("duration") or 0) / 60.0))
            act_names.append(f"{name} ({dur_min}m)" if dur_min > 0 else str(name))
        if act_names:
            entry["activities"] = act_names

    # Only return if we actually got at least one real Garmin metric
    return entry if len(entry) > 1 else None


def upload_to_app(app_url, sync_pin, days):
    endpoint = app_url.rstrip("/") + "/api/garmin"
    payload = json.dumps(
        {"syncedAt": int(time.time() * 1000), "days": days}
    ).encode("utf-8")

    req = urllib.request.Request(
        endpoint,
        data=payload,
        method="PUT",
        headers={
            "Content-Type": "application/json",
            "X-Sync-Pin": sync_pin,
            "User-Agent": "CornerAndCut-GarminSync/1.0",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            body = resp.read().decode("utf-8", errors="replace")
            print(f"[ok] Uploaded {len(days)} day(s) to {endpoint}: {resp.status} {body}")
    except urllib.error.HTTPError as err:
        err_body = err.read().decode("utf-8", errors="replace")
        print(f"[error] Upload failed HTTP {err.status}: {err_body}", file=sys.stderr)
        sys.exit(1)


def main():
    email = os.environ.get("GARMIN_EMAIL", "").strip()
    password = os.environ.get("GARMIN_PASSWORD", "").strip()
    sync_pin = os.environ.get("SYNC_PIN", "").strip()
    app_url = os.environ.get("APP_URL", "https://physique-hub.netlify.app").strip() or "https://physique-hub.netlify.app"
    days_back = int(os.environ.get("GARMIN_DAYS_BACK", "3"))

    if not email or not password:
        print("[error] Missing GARMIN_EMAIL or GARMIN_PASSWORD secret.", file=sys.stderr)
        sys.exit(1)
    if not sync_pin:
        print("[error] Missing SYNC_PIN secret.", file=sys.stderr)
        sys.exit(1)

    print("Logging in to Garmin Connect...")
    api = Garmin(email, password)
    api.login()
    print("[ok] Authenticated with Garmin Connect.")

    today = date.today()
    days_payload = {}
    for offset in range(days_back):
        dt = (today - timedelta(days=offset)).isoformat()
        print(f"Fetching {dt}...")
        entry = extract_day(api, dt)
        if entry:
            days_payload[dt] = entry
            print(f"  -> collected keys: {', '.join(sorted(entry.keys()))}")
        else:
            print(f"  -> no metrics recorded yet for {dt}")

    if not days_payload:
        print("[warn] No Garmin metrics found for the requested dates yet (wear the watch & sync in Garmin Connect app first).")
        return

    upload_to_app(app_url, sync_pin, days_payload)


if __name__ == "__main__":
    main()
