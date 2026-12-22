"""Order processing — exercises decorators, f-strings, type hints, dunder names."""
from __future__ import annotations

import re
from dataclasses import dataclass, field
from typing import Iterable, Optional

TAX_RATE = 0.08
PATTERN = re.compile(r"^ORD-(?P<year>\d{4})-\d+$")


@dataclass(frozen=True)
class Order:
    id: str
    lines: list[tuple[str, int, float]] = field(default_factory=list)
    note: Optional[str] = None

    def total(self, *, with_tax: bool = True) -> float:
        subtotal = sum(qty * price for _, qty, price in self.lines)
        return round(subtotal * (1 + TAX_RATE) if with_tax else subtotal, 2)

    def __repr__(self) -> str:
        return f"<Order {self.id!r} total={self.total():.2f}>"


def parse(raw: Iterable[str]) -> list[Order]:
    orders: list[Order] = []
    for line in raw:
        if not (m := PATTERN.match(line)):
            raise ValueError(f"bad id: {line}")  # fail fast
        orders.append(Order(id=m.group(0)))
    return orders


if __name__ == "__main__":
    print(parse(["ORD-2026-001", "ORD-2026-002"]), None, True)
