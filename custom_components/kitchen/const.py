"""Constants for the Kitchen integration."""

from datetime import time
from typing import Final

DOMAIN: Final = "kitchen"

CONF_SHOPPING_LIST: Final = "shopping_list"
CONF_WARNING_DAYS: Final = "warning_days"
CONF_NOTIFY_TIME: Final = "notify_time"
CONF_NOTIFY_TARGETS: Final = "notify_targets"
CONF_AI_TASK_ENTITY: Final = "ai_task_entity"
CONF_UPCITEMDB: Final = "upcitemdb"

DEFAULT_WARNING_DAYS: Final = 2
DEFAULT_NOTIFY_TIME: Final = time(9, 0)
DEFAULT_UPCITEMDB: Final = True

EVENT_ITEM_ADDED: Final = "kitchen_item_added"
EVENT_ITEM_CONSUMED: Final = "kitchen_item_consumed"
EVENT_EXPIRING: Final = "kitchen_expiring"
EVENT_SCAN_RESULT: Final = "kitchen_scan_result"

SIGNAL_UPDATED: Final = "kitchen_updated"
"""Sent after every change to the inventory and at local midnight."""

GITHUB_URL: Final = "https://github.com/kacperkwapisz/kitchen"

URL_BASE: Final = "/kitchen_static"
PANEL_URL_PATH: Final = "kitchen"
PANEL_COMPONENT: Final = "kitchen-panel"
PANEL_FILE: Final = "kitchen-panel.js"
CARDS_FILE: Final = "kitchen-cards.js"
