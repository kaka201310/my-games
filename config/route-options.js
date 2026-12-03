// 路线规划可调参数
window.ROUTE_OPTIONS = {
  "drivingPolicies": [
    "LEAST_TIME",
    "LEAST_DISTANCE"
  ],
  "segmentTimeoutMs": 12000,
  "wholeRouteTimeoutMs": 20000,
  "maxAttempts": 2,
  "alignThresholdMeters": 600,
  "nearestPointEpsilonMeters": 5,
  "useWalkingFallback": true
};
