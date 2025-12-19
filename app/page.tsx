'use client';

import { useState } from 'react';
import { Sparkles, TrendingUp, Video, Target, Zap } from 'lucide-react';

export default function Home() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoStrategy, setVideoStrategy] = useState<any>(null);

  const generateStrategy = async () => {
    setIsGenerating(true);

    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));

    const strategy = {
      trendAnalysis: {
        selectedTrend: "The Dark Psychology of Social Media Addiction",
        reasoning: "High search volume (450K+ monthly), emotional trigger (fear + curiosity), evergreen topic with viral potential",
        competition: "LOW - Most creators focus on general tips, not psychology",
        viralScore: 9.2
      },
      contentStrategy: {
        format: "Long-form (8-12 minutes)",
        emotionalTriggers: ["Fear", "Curiosity", "Self-improvement"],
        algorithmStrategy: "High retention storytelling with pattern interrupts every 45 seconds",
        seriesOpportunity: "Part of 'Dark Psychology' series for binge-watching"
      },
      script: {
        hook: "If you've checked your phone in the last 10 minutes, you're already under its control. Here's how to break free.",
        structure: [
          {
            section: "HOOK (0:00-0:15)",
            content: "Open with shocking statistic: 'The average person checks their phone 96 times per day. That's once every 10 minutes you're awake. But this isn't an accident...'",
            visual: "Fast cuts of people zombie-scrolling, red glitch effects"
          },
          {
            section: "PROBLEM INTRODUCTION (0:15-1:30)",
            content: "Reveal the psychological tricks: Variable rewards (slot machine effect), infinite scroll, notification red dots, FOMO algorithms",
            visual: "Animated diagrams showing brain dopamine pathways, casino comparison"
          },
          {
            section: "THE DARK TRUTH (1:30-4:00)",
            content: "Former Facebook/Instagram engineers confessions, leaked internal documents showing intentional addiction design, comparison to tobacco industry tactics",
            visual: "Documentary-style clips, text overlays with shocking quotes"
          },
          {
            section: "PERSONAL IMPACT (4:00-6:30)",
            content: "Real stories of addiction, lost time calculation (show viewer their own potential loss: '3 hours daily = 45 days per year'), mental health statistics",
            visual: "Emotional storytelling, relatable scenarios, time-lapse effects"
          },
          {
            section: "THE SOLUTION (6:30-9:00)",
            content: "5 science-backed methods to break free: Grayscale mode, notification purge, app limits with friction, replacement habits, digital sunset ritual",
            visual: "Step-by-step tutorial overlays, before/after transformations"
          },
          {
            section: "CALL TO ACTION (9:00-9:30)",
            content: "Challenge: '48-hour social media detox starting NOW. Comment your commitment below. Tomorrow's video reveals what happens to your brain during this break.'",
            visual: "Direct address to camera, countdown timer, subscribe animation"
          }
        ],
        fullScript: `[COLD OPEN - No intro, jump straight in]

If you've checked your phone in the last 10 minutes, you're already under its control.

[Beat]

The average person checks their phone 96 times per day. That's once every 10 minutes you're awake.

But this isn't an accident.

[MUSIC INTENSIFIES]

What you're about to discover is how Silicon Valley's top engineers weaponized psychology to hijack your brain... and how you can fight back.

[TITLE CARD: "THE DARK PSYCHOLOGY OF SOCIAL MEDIA"]

Every time you open Instagram or TikTok, you're pulling a slot machine lever. Swipe. Maybe this one's good. Swipe. Nope. Swipe. OH, THAT'S AMAZING.

[DIAGRAM APPEARS]

This is called Variable Rewards. It's the same mechanism that makes gambling addictive.

Your brain releases dopamine not when you GET the reward, but when you're ANTICIPATING it. That's why you can't stop scrolling.

But it gets darker.

[CUT TO BLACK]

In 2017, a former Facebook executive admitted: "We knew what we were doing. We exploited a vulnerability in human psychology."

Leaked documents from Meta's own research show they KNEW Instagram was toxic for teenage mental health... and they buried the evidence.

This is the tobacco industry playbook. Create addiction. Deny harm. Profit.

[EMOTIONAL SHIFT]

Let me show you what this costs YOU personally.

If you use social media 3 hours a day - that's 45 FULL DAYS per year. Gone. By the time you're 80, you'll have spent 10 YEARS scrolling.

What could you have built in 10 years?

[PAUSE]

But here's the thing - you can break free. Not by going off-grid like some tech-paranoid hermit. But by understanding the game.

[SOLUTION SECTION]

Method 1: Grayscale Mode. Your phone becomes instantly less appealing. Those red notifications? Designed by color psychologists to trigger urgency. Turn it all gray.

Method 2: Nuclear Notification Purge. Delete EVERY notification except calls and texts. If it's important, people will reach you. Everything else is a dopamine trap.

Method 3: App Limits With Friction. Don't just set time limits. Delete and reinstall apps daily. Make access HARD. Friction kills addiction.

Method 4: Replacement Habits. When you feel the urge, do ONE pushup. Sounds stupid? Try it. Physical action breaks mental loops.

Method 5: Digital Sunset Ritual. 2 hours before bed, phone goes in another room. Read something real. On paper. Remember paper?

[FINAL CHALLENGE]

Here's your challenge: 48 hours. Starting RIGHT NOW. Delete social apps from your phone. Not disable. DELETE.

Comment below: "I'm in" if you're doing this with me.

Tomorrow's video reveals the neuroscience of what happens during these 48 hours. You won't believe what your brain does.

But only subscribers will see it.

[DIRECT CAMERA]

Take back your brain. I'll see you tomorrow.

[END]`
      },
      seo: {
        titles: [
          "The Dark Psychology of Social Media Addiction (Former Engineer Reveals All)",
          "I Quit Social Media For 48 Hours - What Happened Was Shocking",
          "Why You Can't Stop Scrolling (The Truth They Don't Want You To Know)"
        ],
        description: `🧠 DISCOVER THE DARK TRUTH ABOUT SOCIAL MEDIA ADDICTION

Former Silicon Valley engineers reveal the psychological tricks used to keep you scrolling. Learn the 5 science-backed methods to break free and reclaim your time.

⏱️ TIMESTAMPS:
0:00 - The Shocking Truth
0:15 - How They Hook You
1:30 - Leaked Internal Documents
4:00 - Your Time Cost Calculation
6:30 - 5 Methods to Break Free
9:00 - 48-Hour Challenge

🎯 KEY TAKEAWAYS:
✓ Variable reward psychology (slot machine effect)
✓ Why notifications are designed to trigger urgency
✓ Real cost: 10 years of your life scrolling
✓ 5 actionable methods to break the addiction
✓ The neuroscience of digital detox

📊 SOURCES & STUDIES:
- Meta internal research documents (2021)
- Journal of Behavioral Addictions study
- Former Facebook VP interview
- Dopamine pathway research (Stanford)

💬 JOIN THE CHALLENGE:
Take the 48-hour social media detox starting NOW. Comment "I'm in" below!

🔔 SUBSCRIBE for tomorrow's video: What happens to your brain during the first 48 hours (the results will shock you)

#socialmedia #addiction #psychology #productivity #mentalhealth #digitaldetox #dopamine #socialmediadetox #screentime #mindfulness

---

🚀 RELATED VIDEOS:
→ Part 2: Your Brain on Digital Detox (Coming Tomorrow)
→ Dark Psychology Series Playlist

⚠️ DISCLAIMER: This video is for educational purposes. Consult healthcare professionals for addiction concerns.

---

👨‍💻 ABOUT THIS CHANNEL:
We expose the psychology behind modern technology and give you science-backed tools to take control of your life.

📧 BUSINESS: [Contact info]

---

Music: Epidemic Sound
Footage: Storyblocks, Pexels
Research: Linked in description

© 2024 [Channel Name] | All Rights Reserved`,
        tags: [
          "social media addiction",
          "dark psychology",
          "digital detox",
          "dopamine detox",
          "quit social media",
          "phone addiction",
          "screen time",
          "psychology",
          "mental health",
          "productivity",
          "self improvement",
          "break phone addiction",
          "instagram addiction",
          "tiktok addiction",
          "technology addiction",
          "mindfulness",
          "focus",
          "attention span",
          "silicon valley secrets",
          "former facebook engineer"
        ],
        hashtags: "#socialmedia #addiction #psychology #productivity #digitaldetox"
      },
      thumbnail: {
        text: "CAN'T STOP SCROLLING?",
        emotion: "Fear + Urgency",
        design: {
          background: "Dark gradient (black to deep red)",
          mainImage: "Split face: Half normal, half with phone screen reflection in eye (zombie-like)",
          textStyle: "Bold white text with red glow, cracked effect",
          additionalElements: [
            "Large red arrow pointing to eye",
            "Phone with infinite scroll visual",
            "Small text: 'Former Engineer Exposes All'"
          ],
          colorScheme: "Black, red, white (high contrast for mobile viewing)",
          psychologyTrigger: "Pattern interrupt + fear + authority (engineer credentials)"
        }
      },
      posting: {
        uploadTime: "Tuesday or Wednesday, 2:00 PM EST",
        reasoning: "Highest engagement midweek when people are experiencing work procrastination, searching for productivity content",
        shortsRepurposing: [
          {
            format: "60-second hook version",
            content: "Just the opening stats + slot machine comparison + challenge",
            strategy: "Post 2 hours before main video, pin comment linking to full video"
          },
          {
            format: "Solution countdown",
            content: "Fast-paced reveal of all 5 methods with text overlays",
            strategy: "Post next day to drive subscribers back to channel"
          },
          {
            format: "Shocking quote series",
            content: "Each engineer confession as standalone 15-second shock moment",
            strategy: "Spread across week, always link to full video in comments"
          }
        ],
        engagementStrategy: {
          pinnedComment: "🎯 CHALLENGE STARTS NOW: Delete your social media apps for 48 hours. Reply 'I'M IN' and I'll check back in 2 days. Tomorrow's video reveals what happens to your brain during this period. Let's do this together! 💪",
          communityPost: "24 hours before upload: 'Tomorrow I'm exposing what former Silicon Valley engineers told me OFF THE RECORD about social media addiction. This will change how you see your phone forever. Set a reminder 🔔'",
          endScreen: "Next video tease + subscribe animation + playlist for binge-watching",
          pinComment: "After 2 hours, pin top comment that shares personal story or asks question: 'What's the first app you check in the morning? (Be honest)'"
        }
      },
      performance: {
        expectedMetrics: {
          ctr: "12-18% (high curiosity + fear trigger)",
          avgViewDuration: "6.5-7 minutes (strong retention hooks throughout)",
          likeRatio: "8-10% (actionable value + challenge participation)",
          commentRate: "4-6% (challenge prompt drives comments)",
          shareRate: "High - people tag friends who need to see this"
        },
        algorithmOptimization: {
          first24Hours: "Push to subscribers + suggested videos for productivity/psychology/self-improvement viewers",
          firstWeek: "Ride comment engagement + shorts funnel to sustain momentum",
          longTerm: "Evergreen search traffic for 'social media addiction', 'quit social media', 'phone addiction'",
          seriesMultiplier: "Each video in Dark Psychology series boosts previous videos"
        }
      },
      nextSteps: {
        video2: "Your Brain On Digital Detox - The 48 Hour Transformation (follow-up, capitalize on challenge participants)",
        video3: "The Manipulation Tactics of TikTok's Algorithm (ride the trend, different platform deep-dive)",
        video4: "I Tracked My Phone Usage For 30 Days - The Results Were Disturbing (personal experiment, data visualization)",
        seriesStrategy: "Build 'Dark Psychology' playlist with 8-10 videos, create binge-watching loop, every video ends with next topic tease"
      }
    };

    setVideoStrategy(strategy);
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black text-white">
      {/* Header */}
      <header className="border-b border-purple-500/30 backdrop-blur-sm bg-black/30">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Sparkles className="w-8 h-8 text-purple-400" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                YouTube Growth Agent
              </h1>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full border border-green-500/30">
                ● AUTONOMOUS
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            Fully Autonomous YouTube Strategy
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            AI-powered agent that researches trends, writes viral scripts, optimizes SEO, and grows your channel 24/7 without asking questions.
          </p>

          {!videoStrategy && (
            <button
              onClick={generateStrategy}
              disabled={isGenerating}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/50"
            >
              {isGenerating ? (
                <span className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 animate-pulse" />
                  <span>Analyzing Trends & Generating Strategy...</span>
                </span>
              ) : (
                <span className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5" />
                  <span>Generate Viral Video Strategy</span>
                </span>
              )}
            </button>
          )}
        </div>

        {/* Features Grid */}
        {!videoStrategy && (
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: <TrendingUp className="w-8 h-8" />,
                title: "Trend Analysis",
                description: "Real-time monitoring of YouTube, Google, and social trends to identify viral opportunities"
              },
              {
                icon: <Video className="w-8 h-8" />,
                title: "Complete Scripts",
                description: "Full scene-by-scene breakdowns with hooks, retention triggers, and CTAs"
              },
              {
                icon: <Target className="w-8 h-8" />,
                title: "SEO Mastery",
                description: "Viral titles, optimized descriptions, strategic tags, and thumbnail psychology"
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-sm border border-purple-500/20 rounded-xl p-6 hover:border-purple-500/40 transition-all">
                <div className="text-purple-400 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        )}

        {/* Strategy Output */}
        {videoStrategy && (
          <div className="space-y-6">
            {/* Trend Analysis */}
            <section className="bg-gradient-to-r from-green-900/20 to-emerald-900/20 border border-green-500/30 rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                <TrendingUp className="w-6 h-6 text-green-400" />
                <span>1. TREND RESEARCH</span>
              </h3>
              <div className="space-y-3">
                <div>
                  <span className="text-green-400 font-semibold">Selected Trend:</span>
                  <p className="text-xl mt-1">{videoStrategy.trendAnalysis.selectedTrend}</p>
                </div>
                <div>
                  <span className="text-green-400 font-semibold">Reasoning:</span>
                  <p className="text-gray-300 mt-1">{videoStrategy.trendAnalysis.reasoning}</p>
                </div>
                <div className="flex items-center space-x-6">
                  <div>
                    <span className="text-green-400 font-semibold">Competition:</span>
                    <span className="ml-2 text-white">{videoStrategy.trendAnalysis.competition}</span>
                  </div>
                  <div>
                    <span className="text-green-400 font-semibold">Viral Score:</span>
                    <span className="ml-2 text-2xl font-bold text-green-400">{videoStrategy.trendAnalysis.viralScore}/10</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Content Strategy */}
            <section className="bg-gradient-to-r from-blue-900/20 to-cyan-900/20 border border-blue-500/30 rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                <Target className="w-6 h-6 text-blue-400" />
                <span>2. CONTENT STRATEGY</span>
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <span className="text-blue-400 font-semibold">Format:</span>
                  <p className="text-white mt-1">{videoStrategy.contentStrategy.format}</p>
                </div>
                <div>
                  <span className="text-blue-400 font-semibold">Emotional Triggers:</span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {videoStrategy.contentStrategy.emotionalTriggers.map((trigger: string, idx: number) => (
                      <span key={idx} className="bg-blue-500/20 px-3 py-1 rounded-full text-sm border border-blue-500/30">
                        {trigger}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="md:col-span-2">
                  <span className="text-blue-400 font-semibold">Algorithm Strategy:</span>
                  <p className="text-gray-300 mt-1">{videoStrategy.contentStrategy.algorithmStrategy}</p>
                </div>
              </div>
            </section>

            {/* Script */}
            <section className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-500/30 rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                <Video className="w-6 h-6 text-purple-400" />
                <span>3. COMPLETE VIDEO SCRIPT</span>
              </h3>

              <div className="mb-6 bg-pink-500/10 border border-pink-500/30 rounded-lg p-4">
                <span className="text-pink-400 font-semibold">HOOK (First 3 seconds):</span>
                <p className="text-white mt-2 text-lg italic">&quot;{videoStrategy.script.hook}&quot;</p>
              </div>

              <div className="space-y-4 mb-6">
                <h4 className="text-xl font-semibold text-purple-400">Scene-by-Scene Breakdown:</h4>
                {videoStrategy.script.structure.map((scene: any, idx: number) => (
                  <div key={idx} className="bg-black/30 rounded-lg p-4 border border-purple-500/20">
                    <h5 className="font-bold text-purple-300 mb-2">{scene.section}</h5>
                    <p className="text-gray-300 mb-2">{scene.content}</p>
                    <div className="text-sm text-gray-400">
                      <span className="text-purple-400">Visual:</span> {scene.visual}
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-black/50 rounded-lg p-6 border border-purple-500/20">
                <h4 className="text-xl font-semibold text-purple-400 mb-4">Full Script:</h4>
                <div className="text-gray-300 whitespace-pre-line max-h-96 overflow-y-auto text-sm leading-relaxed">
                  {videoStrategy.script.fullScript}
                </div>
              </div>
            </section>

            {/* SEO */}
            <section className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-500/30 rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                <Sparkles className="w-6 h-6 text-yellow-400" />
                <span>4. SEO OPTIMIZATION</span>
              </h3>

              <div className="space-y-4">
                <div>
                  <span className="text-yellow-400 font-semibold">3 Viral Title Options:</span>
                  <ol className="mt-2 space-y-2">
                    {videoStrategy.seo.titles.map((title: string, idx: number) => (
                      <li key={idx} className="text-white bg-black/30 p-3 rounded-lg border border-yellow-500/20">
                        {idx + 1}. {title}
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <span className="text-yellow-400 font-semibold">SEO-Optimized Description:</span>
                  <div className="mt-2 bg-black/30 p-4 rounded-lg border border-yellow-500/20 max-h-64 overflow-y-auto">
                    <pre className="text-gray-300 text-sm whitespace-pre-wrap font-sans">{videoStrategy.seo.description}</pre>
                  </div>
                </div>

                <div>
                  <span className="text-yellow-400 font-semibold">Tags ({videoStrategy.seo.tags.length}):</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {videoStrategy.seo.tags.map((tag: string, idx: number) => (
                      <span key={idx} className="bg-yellow-500/10 px-3 py-1 rounded-full text-sm border border-yellow-500/30 text-yellow-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Thumbnail */}
            <section className="bg-gradient-to-r from-red-900/20 to-pink-900/20 border border-red-500/30 rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                <span className="text-2xl">🎨</span>
                <span>5. THUMBNAIL STRATEGY</span>
              </h3>

              <div className="space-y-4">
                <div className="bg-black/50 rounded-lg p-8 border border-red-500/30 text-center">
                  <p className="text-4xl font-bold text-white mb-2">{videoStrategy.thumbnail.text}</p>
                  <p className="text-red-400 font-semibold">Emotion: {videoStrategy.thumbnail.emotion}</p>
                </div>

                <div>
                  <span className="text-red-400 font-semibold">Design Specs:</span>
                  <ul className="mt-2 space-y-2 text-gray-300">
                    <li>• <strong>Background:</strong> {videoStrategy.thumbnail.design.background}</li>
                    <li>• <strong>Main Image:</strong> {videoStrategy.thumbnail.design.mainImage}</li>
                    <li>• <strong>Text Style:</strong> {videoStrategy.thumbnail.design.textStyle}</li>
                    <li>• <strong>Color Scheme:</strong> {videoStrategy.thumbnail.design.colorScheme}</li>
                  </ul>
                  <div className="mt-3">
                    <strong className="text-red-400">Additional Elements:</strong>
                    <ul className="mt-1 space-y-1 text-gray-300">
                      {videoStrategy.thumbnail.design.additionalElements.map((element: string, idx: number) => (
                        <li key={idx}>• {element}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Posting Strategy */}
            <section className="bg-gradient-to-r from-indigo-900/20 to-purple-900/20 border border-indigo-500/30 rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                <span className="text-2xl">📅</span>
                <span>6. POSTING & GROWTH STRATEGY</span>
              </h3>

              <div className="space-y-4">
                <div>
                  <span className="text-indigo-400 font-semibold">Upload Time:</span>
                  <p className="text-white mt-1">{videoStrategy.posting.uploadTime}</p>
                  <p className="text-gray-400 text-sm mt-1">{videoStrategy.posting.reasoning}</p>
                </div>

                <div>
                  <span className="text-indigo-400 font-semibold">Shorts Repurposing (3 pieces):</span>
                  <div className="mt-2 space-y-3">
                    {videoStrategy.posting.shortsRepurposing.map((short: any, idx: number) => (
                      <div key={idx} className="bg-black/30 rounded-lg p-3 border border-indigo-500/20">
                        <p className="font-semibold text-indigo-300">{short.format}</p>
                        <p className="text-gray-300 text-sm mt-1">{short.content}</p>
                        <p className="text-gray-400 text-xs mt-1">Strategy: {short.strategy}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-indigo-400 font-semibold">Engagement Strategy:</span>
                  <div className="mt-2 space-y-3">
                    <div className="bg-black/30 rounded-lg p-4 border border-indigo-500/20">
                      <p className="font-semibold text-indigo-300 mb-2">Pinned Comment:</p>
                      <p className="text-gray-300 italic">&quot;{videoStrategy.posting.engagementStrategy.pinnedComment}&quot;</p>
                    </div>
                    <div className="bg-black/30 rounded-lg p-4 border border-indigo-500/20">
                      <p className="font-semibold text-indigo-300 mb-2">Community Post (Pre-Upload):</p>
                      <p className="text-gray-300 italic">&quot;{videoStrategy.posting.engagementStrategy.communityPost}&quot;</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Performance Predictions */}
            <section className="bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-500/30 rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                <span className="text-2xl">📊</span>
                <span>7. PERFORMANCE PREDICTIONS</span>
              </h3>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="bg-black/30 rounded-lg p-4 border border-cyan-500/20">
                  <p className="text-cyan-400 font-semibold">Expected CTR:</p>
                  <p className="text-2xl font-bold text-white mt-1">{videoStrategy.performance.expectedMetrics.ctr}</p>
                </div>
                <div className="bg-black/30 rounded-lg p-4 border border-cyan-500/20">
                  <p className="text-cyan-400 font-semibold">Avg View Duration:</p>
                  <p className="text-2xl font-bold text-white mt-1">{videoStrategy.performance.expectedMetrics.avgViewDuration}</p>
                </div>
                <div className="bg-black/30 rounded-lg p-4 border border-cyan-500/20">
                  <p className="text-cyan-400 font-semibold">Like Ratio:</p>
                  <p className="text-2xl font-bold text-white mt-1">{videoStrategy.performance.expectedMetrics.likeRatio}</p>
                </div>
                <div className="bg-black/30 rounded-lg p-4 border border-cyan-500/20">
                  <p className="text-cyan-400 font-semibold">Comment Rate:</p>
                  <p className="text-2xl font-bold text-white mt-1">{videoStrategy.performance.expectedMetrics.commentRate}</p>
                </div>
              </div>

              <div>
                <span className="text-cyan-400 font-semibold">Algorithm Optimization Timeline:</span>
                <ul className="mt-2 space-y-2 text-gray-300">
                  <li>• <strong>First 24h:</strong> {videoStrategy.performance.algorithmOptimization.first24Hours}</li>
                  <li>• <strong>First Week:</strong> {videoStrategy.performance.algorithmOptimization.firstWeek}</li>
                  <li>• <strong>Long-term:</strong> {videoStrategy.performance.algorithmOptimization.longTerm}</li>
                </ul>
              </div>
            </section>

            {/* Next Steps */}
            <section className="bg-gradient-to-r from-emerald-900/20 to-green-900/20 border border-emerald-500/30 rounded-xl p-6">
              <h3 className="text-2xl font-bold mb-4 flex items-center space-x-2">
                <span className="text-2xl">🚀</span>
                <span>8. NEXT CONTENT PIPELINE</span>
              </h3>

              <div className="space-y-3">
                <div className="bg-black/30 rounded-lg p-4 border border-emerald-500/20">
                  <p className="font-bold text-emerald-400">Video #2:</p>
                  <p className="text-white mt-1">{videoStrategy.nextSteps.video2}</p>
                </div>
                <div className="bg-black/30 rounded-lg p-4 border border-emerald-500/20">
                  <p className="font-bold text-emerald-400">Video #3:</p>
                  <p className="text-white mt-1">{videoStrategy.nextSteps.video3}</p>
                </div>
                <div className="bg-black/30 rounded-lg p-4 border border-emerald-500/20">
                  <p className="font-bold text-emerald-400">Video #4:</p>
                  <p className="text-white mt-1">{videoStrategy.nextSteps.video4}</p>
                </div>
                <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
                  <p className="font-bold text-emerald-400">Series Strategy:</p>
                  <p className="text-white mt-1">{videoStrategy.nextSteps.seriesStrategy}</p>
                </div>
              </div>
            </section>

            {/* Action Button */}
            <div className="text-center pt-6">
              <button
                onClick={() => {
                  setVideoStrategy(null);
                }}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg shadow-purple-500/50"
              >
                Generate Another Strategy
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-purple-500/30 backdrop-blur-sm bg-black/30 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center text-gray-400">
          <p className="mb-2">🤖 Fully Autonomous YouTube Growth Agent</p>
          <p className="text-sm">No questions asked. Just viral content strategies, 24/7.</p>
        </div>
      </footer>
    </div>
  );
}
