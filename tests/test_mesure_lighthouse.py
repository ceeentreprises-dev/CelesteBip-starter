import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
import mesure_lighthouse as ml  # noqa: E402


class ScoresTest(unittest.TestCase):
    def test_missing_scores_count_as_zero(self):
        report = {"categories": {"seo": {"score": .95}, "performance": {"score": None}}}
        self.assertEqual(ml.scores(report), {"performance": 0, "accessibility": 0, "best-practices": 0, "seo": 95})


if __name__ == "__main__":
    unittest.main()
