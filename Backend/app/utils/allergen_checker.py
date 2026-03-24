def normalize_text_list(items: list[str]) -> list[str]:
    return [item.strip().lower() for item in items if item and item.strip()]


def item_contains_any(source_items: list[str], target_items: list[str]) -> bool:
    source_normalized = normalize_text_list(source_items)
    target_normalized = normalize_text_list(target_items)

    for s in source_normalized:
        for t in target_normalized:
            if s == t or t in s or s in t:
                return True
    return False