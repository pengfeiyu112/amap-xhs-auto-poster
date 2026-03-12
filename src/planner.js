// src/planner.js

// Mocking LLM interaction for the assignment code.
// In a real OpenClaw environment, we would use `openclaw.llm.chat(...)`.

async function generateTopics(count, theme) {
  // Simulate AI "thinking" time
  await new Promise(r => setTimeout(r, 1000));

  const amapFeatures = [
    "红绿灯倒计时",
    "AR实景导航",
    "家人地图",
    "打车比价",
    "沉浸式3D地图",
    "停车位推荐"
  ];

  // Logic: Mix the user theme with random Amap features to create viral angles
  const topics = [];
  for (let i = 0; i < count; i++) {
    const feature = amapFeatures[Math.floor(Math.random() * amapFeatures.length)];
    topics.push({
      id: i,
      theme: theme,
      feature: feature,
      // In reality, LLM generates these catchy titles
      title: `Generate viral title for ${feature} in context of ${theme}`, 
      angle: `Focus on how ${feature} solves pain points during ${theme}`
    });
  }

  // Hardcoded examples for the demo effect
  if (theme === "weekend_getaway") {
    return [
      { feature: "AR实景导航", title: "路痴救星！高德AR导航带你找遍网红店", angle: "pain_point_solution" },
      { feature: "打车比价", title: "周末出去浪，这样打车立省30块！", angle: "money_saving" },
      { feature: "足迹地图", title: "高德这个隐藏功能，记录了我和他的所有旅行", angle: "emotional" }
    ];
  }

  return topics;
}

module.exports = { generateTopics };
