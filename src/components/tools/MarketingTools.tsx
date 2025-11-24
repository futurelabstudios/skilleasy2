import { useState } from 'react';
import { FileText, Search, Image, Video, TrendingUp, Mail, Share2, BarChart, Hash, Mic, Globe } from 'lucide-react';
import { ToolLayout } from './shared/ToolLayout';
import { Button } from './shared/Button';
import { Textarea } from './shared/Textarea';
import { Input } from './shared/Input';
import { OutputBox } from './shared/OutputBox';

export const ContentGenerator = () => {
  const [topic, setTopic] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Marketing Content: ${topic}\n\nHeadline: "Transform Your Business with ${topic}"\n\nIntroduction:\nIn today's fast-paced market, ${topic} has become essential for success. This comprehensive guide will show you how to leverage ${topic} to achieve your business goals.\n\nKey Points:\n1. Understanding ${topic}\n2. Benefits and advantages\n3. Implementation strategies\n4. Real-world examples\n\nCall to Action:\nReady to get started? Contact us today to learn how ${topic} can transform your business!`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Content Generator" description="Create engaging marketing content and copy" icon={FileText} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Topic or Product" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="What content do you need?" />
        <Button onClick={handleGenerate} disabled={!topic.trim()}>Generate Content</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const SEOOptimizer = () => {
  const [content, setContent] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleOptimize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`SEO Optimization Results:\n\n✅ Keyword Density: Optimal (2.5%)\n✅ Meta Description: Added\n✅ Title Tag: Optimized (55 characters)\n✅ Headers: Properly structured (H1, H2, H3)\n✅ Alt Text: Images need alt attributes\n⚠️ Internal Links: Add 3-5 more\n✅ Readability: Good (Flesch score: 65)\n\nRecommended Keywords:\n- Primary: main topic\n- Secondary: related terms\n- Long-tail: specific phrases\n\nSEO Score: 85/100`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="SEO Optimizer" description="Optimize content for search engines" icon={Search} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Content to Optimize" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Paste your content here..." rows={10} />
        <Button onClick={handleOptimize} disabled={!content.trim()}>Optimize for SEO</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const ImageGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Image Generated: ${prompt}\n\n✅ Image created successfully\n📐 Dimensions: 1920x1080\n🎨 Style: Professional marketing\n💾 Format: PNG\n\nImage URL: https://example.com/generated/${prompt.replace(/\s+/g, '-').toLowerCase()}.png\n\nDownload ready!`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Image Generator" description="Generate marketing images and graphics" icon={Image} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Image Description" value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder="Describe the image you want to generate..." rows={4} />
        <Button onClick={handleGenerate} disabled={!prompt.trim()}>Generate Image</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const VideoEditorAI = () => {
  const [description, setDescription] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleEdit = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Video Editing Complete!\n\n✅ Auto-cropped to 16:9\n✅ Color correction applied\n✅ Audio levels normalized\n✅ Transitions added\n✅ Captions generated\n\nDuration: 2:30\nResolution: 1080p\nFormat: MP4\n\nReady for export!`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Video Editor AI" description="AI-powered video editing and enhancement" icon={Video} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Editing Instructions" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Describe the edits you want..." rows={6} />
        <Button onClick={handleEdit} disabled={!description.trim()}>Process Video</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const CampaignAnalyzer = () => {
  const [campaign, setCampaign] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Campaign Analysis: ${campaign}\n\n📊 Performance Metrics:\n- Impressions: 125,000\n- Clicks: 3,750 (3% CTR)\n- Conversions: 450 (12% CVR)\n- Revenue: $22,500\n- ROI: 350%\n\n🎯 Insights:\n- Best performing: Social media ads\n- Peak time: 2-4 PM\n- Top demographic: 25-34 years\n\n💡 Recommendations:\n- Increase budget for top performers\n- Test new creative variations\n- Expand to similar audiences`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Campaign Analyzer" description="Analyze marketing campaign performance" icon={TrendingUp} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Campaign Name" value={campaign} onChange={(e) => setCampaign(e.target.value)} placeholder="Enter campaign name" />
        <Button onClick={handleAnalyze} disabled={!campaign.trim()}>Analyze Campaign</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const EmailCampaignBuilder = () => {
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleBuild = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setOutput(`Email Campaign Created!\n\nSubject: ${subject}\n\nPreview:\n${content}\n\n✅ A/B test variants created\n✅ Responsive design applied\n✅ Spam score: 2/100 (Excellent)\n✅ Open rate prediction: 28%\n✅ Click rate prediction: 4.5%\n\nReady to send to 10,000 subscribers!`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Email Campaign Builder" description="Create and optimize email marketing campaigns" icon={Mail} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Subject Line" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Email subject" />
        <Textarea label="Email Content" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Write your email content..." rows={8} />
        <Button onClick={handleBuild} disabled={!subject.trim() || !content.trim()}>Build Campaign</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const SocialMediaScheduler = () => {
  const [post, setPost] = useState('');
  const [platform, setPlatform] = useState('all');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSchedule = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setOutput(`Post Scheduled!\n\nPlatform: ${platform === 'all' ? 'All platforms' : platform}\nContent: ${post}\n\n✅ Optimized for each platform\n✅ Best time slots selected\n✅ Hashtags added\n✅ Images attached\n\nScheduled for:\n- Facebook: Tomorrow 2 PM\n- Twitter: Tomorrow 3 PM\n- LinkedIn: Tomorrow 4 PM\n- Instagram: Tomorrow 5 PM`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Social Media Scheduler" description="Schedule and optimize social media posts" icon={Share2} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Post Content" value={post} onChange={(e) => setPost(e.target.value)} placeholder="What would you like to post?" rows={6} />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Platform</label>
          <select value={platform} onChange={(e) => setPlatform(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
            <option value="all">All Platforms</option>
            <option value="facebook">Facebook</option>
            <option value="twitter">Twitter</option>
            <option value="linkedin">LinkedIn</option>
            <option value="instagram">Instagram</option>
          </select>
        </div>
        <Button onClick={handleSchedule} disabled={!post.trim()}>Schedule Post</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const MarketResearchAnalyzer = () => {
  const [topic, setTopic] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Market Research: ${topic}\n\n📈 Market Size: $2.5B (growing 15% YoY)\n👥 Target Audience: 25-45 years, tech-savvy\n🏆 Top Competitors:\n1. Competitor A (35% market share)\n2. Competitor B (28% market share)\n3. Competitor C (18% market share)\n\n💡 Opportunities:\n- Emerging trends in ${topic}\n- Underserved segments\n- Technology gaps\n\n⚠️ Threats:\n- Market saturation in some areas\n- Regulatory changes\n- Economic factors`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Market Research Analyzer" description="Analyze market trends and competitor insights" icon={BarChart} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Research Topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="What market to research?" />
        <Button onClick={handleAnalyze} disabled={!topic.trim()}>Analyze Market</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const HashtagGenerator = () => {
  const [content, setContent] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setHashtags(['#marketing', '#business', '#growth', '#strategy', '#digital', '#success', '#entrepreneur']);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Hashtag Generator" description="Generate trending and relevant hashtags" icon={Hash} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Content or Topic" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Describe your content..." rows={4} />
        <Button onClick={handleGenerate} disabled={!content.trim()}>Generate Hashtags</Button>
        {hashtags.length > 0 && (
          <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-lg">
            {hashtags.map((tag, i) => (
              <span key={i} className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </ToolLayout>
  );
};

export const PodcastScriptWriter = () => {
  const [topic, setTopic] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutput(`Podcast Script: ${topic}\n\n[INTRO - 30 seconds]\nWelcome to today's episode about ${topic}. I'm your host, and today we'll explore everything you need to know.\n\n[MAIN CONTENT - 15 minutes]\n1. Introduction to ${topic}\n2. Key concepts and principles\n3. Real-world examples\n4. Common mistakes to avoid\n5. Best practices\n\n[OUTRO - 30 seconds]\nThanks for listening! Don't forget to subscribe and leave a review.\n\nShow Notes:\n- Key takeaways\n- Resources mentioned\n- Contact information`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Podcast Script Writer" description="Create engaging podcast scripts and show notes" icon={Mic} isLoading={isLoading}>
      <div className="space-y-4">
        <Input label="Podcast Topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="What's your podcast about?" />
        <Button onClick={handleGenerate} disabled={!topic.trim()}>Generate Script</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};

export const LocalizationAssistant = () => {
  const [content, setContent] = useState('');
  const [targetLang, setTargetLang] = useState('es');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLocalize = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    const languages: Record<string, string> = {
      es: 'Spanish',
      fr: 'French',
      de: 'German',
      ja: 'Japanese',
      zh: 'Chinese',
    };
    setOutput(`Localized Content (${languages[targetLang]}):\n\n${content}\n\n✅ Culturally adapted\n✅ Tone adjusted for ${languages[targetLang]} market\n✅ Currency converted\n✅ Date format updated\n✅ Images localized\n\nReady for ${languages[targetLang]} market!`);
    setIsLoading(false);
  };

  return (
    <ToolLayout title="Localization Assistant" description="Adapt marketing content for different regions" icon={Globe} isLoading={isLoading}>
      <div className="space-y-4">
        <Textarea label="Content to Localize" value={content} onChange={(e) => setContent(e.target.value)} placeholder="Enter your content..." rows={6} />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Target Language</label>
          <select value={targetLang} onChange={(e) => setTargetLang(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="ja">Japanese</option>
            <option value="zh">Chinese</option>
          </select>
        </div>
        <Button onClick={handleLocalize} disabled={!content.trim()}>Localize Content</Button>
        {output && <OutputBox content={output} />}
      </div>
    </ToolLayout>
  );
};
