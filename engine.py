def analyze_data(values: list) -> dict:
    if not values:
        return {"error": "empty input", "count": 0}

    nums   = [float(v) for v in values]
    total  = sum(nums)
    mean   = total / len(nums)

    return {
        "count":  len(nums),
        "mean":   round(mean, 4),
        "top":    max(nums),
        "bottom": min(nums),
    }


def summarize(report: dict) -> str:
    if "error" in report:
        return f"[Error] {report['error']}"
    return (
        f"count={report['count']} | "
        f"mean={report['mean']} | "
        f"top={report['top']} | "
        f"bottom={report['bottom']}"
    )
