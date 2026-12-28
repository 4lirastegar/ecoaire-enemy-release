"""Recompute figures from Table 1 of Pettersen et al. 2016 and compare with the text.

Usage: python3 -m checks.check_numbers
"""
import csv

from extraction.papers import ROOT

PAPER_MEANS = {"native": 0.64, "introduced": 0.35}


def total(rows, column):
    return sum(int(row[column]) for row in rows)


def main():
    with open(ROOT / "data" / "pettersen_table1.csv", encoding="utf-8") as file:
        rows = list(csv.DictReader(file))

    print("fish", total(rows, "n_fish"), "(paper: 1278)")
    print("infected fish", total(rows, "n_infected"), "(paper: 253)")
    print("parasites", total(rows, "n_gyrodactylus"), "(paper: 515 examined)")

    for group, paper_mean in PAPER_MEANS.items():
        populations = [row for row in rows if row["group"] == group]
        infected = [row for row in populations if int(row["n_infected"])]
        prevalence = total(populations, "n_infected") / total(populations, "n_fish")
        mean = total(infected, "n_gyrodactylus") / total(infected, "n_fish")
        print(f"{group}: {len(populations)} populations, {len(infected)} infected, "
              f"pooled prevalence {prevalence:.1%}, "
              f"parasites per fish in infected populations {mean:.2f} (paper: {paper_mean})")


if __name__ == "__main__":
    main()
