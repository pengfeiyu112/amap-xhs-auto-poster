// src/index.js
const planner = require('./planner');
const producer = require('./producer');
const publisher = require('./publisher');

/**
 * Main Entry Point for OpenClaw Skill
 * 
 * Logic:
 * 1. Parse arguments (count, theme).
 * 2. Plan topics.
 * 3. Loop: Produce Content -> Publish Content.
 * 4. Report results.
 */
async function main(args) {
  console.log("🚀 Starting Amap x Xiaohongshu Auto-Poster Agent...");
  
  const count = args.count || 3;
  const theme = args.theme || "daily_commute"; // default theme

  // Step 1: Planning
  console.log(`\n📅 Phase 1: Planning ${count} topics for theme '${theme}'...`);
  const topics = await planner.generateTopics(count, theme);
  console.log("✅ Topics generated:", topics.map(t => t.title));

  const results = [];

  // Step 2 & 3: Production & Publishing Loop
  for (let i = 0; i < topics.length; i++) {
    const topic = topics[i];
    console.log(`\n🎨 Processing Post ${i + 1}/${count}: "${topic.title}"`);

    try {
      // Produce
      const content = await producer.createContent(topic);
      console.log("   - Copywriting generated.");
      console.log("   - Images prepared.");

      // Publish
      console.log("   - Publishing to Xiaohongshu...");
      // Note: In a real run, you might want to ask for confirmation here
      // tools.ask_user(`Ready to publish "${content.title}"?`);
      
      const publishResult = await publisher.publish(content);
      
      results.push({
        status: 'success',
        title: content.title,
        url: publishResult.url
      });
      console.log(`   ✅ Published! Link: ${publishResult.url}`);

    } catch (error) {
      console.error(`   ❌ Failed to process post "${topic.title}":`, error.message);
      results.push({ status: 'failed', title: topic.title, error: error.message });
    }
  }

  console.log("\n🏁 All tasks completed.");
  return results;
}

// Export for OpenClaw runtime
module.exports = { run: main };

// Allow direct execution for testing
if (require.main === module) {
  const args = { count: 3, theme: "weekend_getaway" };
  main(args);
}
