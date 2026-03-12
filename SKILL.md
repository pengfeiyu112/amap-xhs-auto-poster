<skill>
  <name>amap-xhs-poster</name>
  <description>
    Auto-generate and publish Xiaohongshu (RedNote) posts promoting Amap (Gaode Map) features.
    Capabilities:
    1. Plan topics based on current trends and Amap features.
    2. Generate viral-style copy and images.
    3. Automate publishing via browser simulation.
    
    Trigger: "generate amap posts", "create xiaohongshu content", "高德小红书发布"
  </description>
  <parameters>
    <parameter>
      <name>count</name>
      <type>number</type>
      <description>Number of posts to generate (default: 3)</description>
      <required>false</required>
    </parameter>
    <parameter>
      <name>theme</name>
      <type>string</type>
      <description>Specific theme or focus (e.g., "travel", "commute")</description>
      <required>false</required>
    </parameter>
  </parameters>
  <usage>
    # Generate and publish 3 posts automatically
    /amap-xhs-poster run --count 3

    # Generate posts about a specific topic
    /amap-xhs-poster run --theme "五一自驾"
  </usage>
  <location>src/index.js</location>
</skill>
