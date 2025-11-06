export const sampleData = [
  {
    "run_id": "master_baseline_001",
    "params": {
      "n_estimators": 100,
      "max_depth": 10
    },
    "metrics": {
      "rmse": 0.020564,
      "mae": 0.007326,
      "r2": 0.84723
    },
    "git_commit": "abc123",
    "comments": "Initial baseline model.",
    "plots": {
      "residuals": "plots/master_baseline_001_residuals.png",
      "feature_importance": "plots/master_baseline_001_feature_importance.png"
    }
  },
  {
    "run_id": "tuned_final_002",
    "params": {
      "n_estimators": 200,
      "max_depth": 25
    },
    "metrics": {
      "rmse": 0.020662,
      "mae": 0.007531,
      "r2": 0.82763
    },
    "git_commit": "def456",
    "comments": "Tuned model with more trees and depth.",
    "plots": {
      "residuals": "plots/tuned_final_002_residuals.png",
      "feature_importance": "plots/tuned_final_002_feature_importance.png"
    }
  },
  {
    "run_id": "experiment_003",
    "params": {
      "n_estimators": 150,
      "max_depth": 15
    },
    "metrics": {
      "rmse": 0.019845,
      "mae": 0.007124,
      "r2": 0.86234
    },
    "git_commit": "ghi789",
    "comments": "Balanced approach with moderate parameters.",
    "plots": {
      "residuals": "plots/experiment_003_residuals.png",
      "feature_importance": "plots/experiment_003_feature_importance.png"
    }
  },
  {
    "run_id": "deep_tree_004",
    "params": {
      "n_estimators": 250,
      "max_depth": 30
    },
    "metrics": {
      "rmse": 0.021123,
      "mae": 0.007845,
      "r2": 0.81456
    },
    "git_commit": "jkl012",
    "comments": "Deep tree experiment - potential overfitting.",
    "plots": {
      "residuals": "plots/deep_tree_004_residuals.png",
      "feature_importance": "plots/deep_tree_004_feature_importance.png"
    }
  },
  {
    "run_id": "optimized_005",
    "params": {
      "n_estimators": 175,
      "max_depth": 18
    },
    "metrics": {
      "rmse": 0.019234,
      "mae": 0.006892,
      "r2": 0.87456
    },
    "git_commit": "mno345",
    "comments": "Optimized hyperparameters using grid search.",
    "plots": {
      "residuals": "plots/optimized_005_residuals.png",
      "feature_importance": "plots/optimized_005_feature_importance.png"
    }
  }
];
