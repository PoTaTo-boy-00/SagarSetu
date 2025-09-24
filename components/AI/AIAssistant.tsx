"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  MessageCircle,
  Send,
  Lightbulb,
  HelpCircle,
  TrendingUp,
  MapPin,
  AlertTriangle,
  BarChart3,
  Clock,
  Zap,
} from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
  type?: "suggestion" | "faq" | "query";
}

const suggestions = [
  {
    id: "oil-spill-kerala",
    title: "Oil Spill Reports in Kerala",
    description:
      "Show me all unverified oil spill reports in Kerala from yesterday",
    icon: MapPin,
    category: "Location Analysis",
  },
  {
    id: "sentiment-goa",
    title: "Public Sentiment Analysis",
    description:
      "What is the public sentiment around the high wave warning in Goa?",
    icon: TrendingUp,
    category: "Sentiment Analysis",
  },
  {
    id: "correlate-cyclone",
    title: "Data Correlation",
    description:
      "Correlate citizen reports with satellite data for cyclone Biparjoy",
    icon: BarChart3,
    category: "Data Analysis",
  },
  {
    id: "high-confidence",
    title: "High Confidence Alerts",
    description:
      "Show me all high-confidence hazard clusters requiring immediate attention",
    icon: AlertTriangle,
    category: "Alert Management",
  },
  {
    id: "response-time",
    title: "Response Time Analysis",
    description:
      "Analyze average response times for different hazard types this week",
    icon: Clock,
    category: "Performance",
  },
  {
    id: "hotspot-detection",
    title: "Dynamic Hotspot Detection",
    description:
      "Identify emerging hazard hotspots based on recent report patterns",
    icon: Zap,
    category: "Predictive Analysis",
  },
];

const faqs = [
  {
    question: "How does the AI confidence scoring work?",
    answer:
      "Our AI system uses multiple data sources including citizen reports, satellite imagery, sensor data, and social media sentiment to calculate confidence scores. Scores above 85% typically indicate high-reliability events that may require immediate attention.",
    category: "AI Analysis",
  },
  {
    question: "What triggers an automatic INCOIS alert?",
    answer:
      "Automatic alerts are triggered when: (1) AI confidence exceeds 90%, (2) Multiple verified reports cluster in the same area, (3) Satellite data confirms citizen reports, or (4) Sensor readings show anomalous patterns.",
    category: "Alert System",
  },
  {
    question: "How can I verify the accuracy of citizen reports?",
    answer:
      "Use the cross-validation panel to compare citizen reports with satellite imagery, nearby sensor readings, and social media activity. Reports with photo evidence and high reporter trust scores are generally more reliable.",
    category: "Report Verification",
  },
  {
    question: "What does the trust score represent?",
    answer:
      "Trust scores (0-100%) are calculated based on a reporter's history of accurate reports, photo evidence quality, location verification, and consistency with other data sources. Scores above 75% indicate reliable reporters.",
    category: "Data Quality",
  },
  {
    question: "How do I export data for external analysis?",
    answer:
      "Go to Analytics > Data Export to select specific datasets, time ranges, and formats (GeoJSON, CSV, Excel). You can export citizen reports, verified incidents, alert data, and analytics summaries.",
    category: "Data Management",
  },
  {
    question: "What should I do if the system shows conflicting data?",
    answer:
      "When data sources conflict, prioritize: (1) INCOIS sensor data, (2) Satellite imagery, (3) High-trust citizen reports, (4) Social media trends. Use the AI assistant to analyze discrepancies and suggest resolution strategies.",
    category: "Data Conflicts",
  },
];

const quickActions = [
  {
    label: "Show Today's High Priority Reports",
    query:
      "Show me all high priority reports from today that need immediate attention",
  },
  {
    label: "Generate Weekly Summary",
    query:
      "Generate a summary of all marine hazard activities from the past week",
  },
  {
    label: "Check System Health",
    query:
      "What is the current system health status and any issues I should know about?",
  },
  {
    label: "Analyze Report Patterns",
    query: "Analyze patterns in citizen reports over the last 48 hours",
  },
];

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your AI assistant for marine hazard analysis. I can help you query data, analyze patterns, correlate information across multiple sources, and provide insights. How can I assist you today?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    "all",
    "Location Analysis",
    "Sentiment Analysis",
    "Data Analysis",
    "Alert Management",
    "Performance",
    "Predictive Analysis",
  ];
  const faqCategories = [
    "all",
    "AI Analysis",
    "Alert System",
    "Report Verification",
    "Data Quality",
    "Data Management",
    "Data Conflicts",
  ];

  const sendMessage = (messageText?: string) => {
    const textToSend = messageText || input;
    if (!textToSend.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: textToSend,
      sender: "user",
      timestamp: new Date(),
      type: messageText ? "suggestion" : "query",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(textToSend),
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const getAIResponse = (query: string): string => {
    const lowercaseQuery = query.toLowerCase();

    if (
      lowercaseQuery.includes("oil spill") &&
      lowercaseQuery.includes("kerala")
    ) {
      return "I found 12 unverified oil spill reports in Kerala from yesterday. 8 are clustered near Kochi port (13.04°N, 80.17°E). Satellite data shows potential oil slick matching citizen reports. Reporter trust scores range from 72-91%. Would you like me to generate a verification priority list or correlate with INCOIS sensor data?";
    } else if (
      lowercaseQuery.includes("sentiment") &&
      lowercaseQuery.includes("goa")
    ) {
      return 'Current sentiment analysis for Goa high wave warning shows: 23% positive (safety compliance), 45% neutral (information sharing), 32% negative (concern/fear). Social media mentions: 156 posts, trending keywords: "dangerous waves", "beach closure", "safety first". Public anxiety levels are moderate (6.2/10). Recommend continued monitoring and clear communication.';
    } else if (
      lowercaseQuery.includes("correlate") &&
      lowercaseQuery.includes("cyclone")
    ) {
      return "Cyclone Biparjoy correlation analysis: 47 citizen reports align with satellite trajectory data (92% accuracy). Wind speed reports vary 85-120 kmph, matching INCOIS buoy readings. Social media sentiment shows high concern (67% negative). Cross-validation confidence: 94%. Recommend escalating to high-priority alert status.";
    } else if (
      lowercaseQuery.includes("high priority") ||
      lowercaseQuery.includes("immediate attention")
    ) {
      return "Today's high priority reports: 3 oil spill clusters (Chennai, Mangalore, Paradip), 2 coastal erosion alerts (Kerala, Odisha), 1 cyclone tracking (Bay of Bengal). Total confidence scores above 85%. 15 reports require immediate verification. Shall I prioritize by population impact or environmental risk?";
    } else if (lowercaseQuery.includes("weekly summary")) {
      return "Weekly Summary (Jan 8-15, 2025): 247 total reports, 189 verified (76.5% accuracy), 15 INCOIS alerts issued. Top hazards: Oil spills (45%), High waves (38%), Coastal erosion (23%). Highest activity: Tamil Nadu coast. System uptime: 99.2%. Public trust score: 83%. Notable: 340% spike in Chennai reports on Jan 12.";
    } else if (lowercaseQuery.includes("system health")) {
      return "System Health Status: ✅ All core systems operational. CPU: 65%, Memory: 72%, Network: 88%. API response times: INCOIS (2.3s), Mobile (1.8s). 6 active data nodes, 1 degraded (Mangalore). Processing queue: 0 backlog. Recent alerts: Social media API rate limiting. Overall system score: 94/100.";
    } else if (
      lowercaseQuery.includes("patterns") &&
      lowercaseQuery.includes("48 hours")
    ) {
      return "Report Pattern Analysis (Last 48h): Detected unusual clustering in Chennai port area (+340% increase). Peak reporting times: 12-2 PM, 6-8 PM. Geographic spread: 67% East coast, 23% West coast, 10% Islands. Hazard correlation: Oil spills often followed by marine life reports (78% correlation). Anomaly: Simultaneous high wave reports across 3 states - investigating weather correlation.";
    } else {
      return "I can help you analyze marine hazard data, correlate reports with satellite imagery, assess public sentiment, track system performance, and suggest alert actions. Try using one of the suggested queries above, or ask about specific hazards, locations, or time periods. I can also explain AI confidence scores, trust metrics, and data correlation methods.";
    }
  };

  const filteredSuggestions =
    activeCategory === "all"
      ? suggestions
      : suggestions.filter((s) => s.category === activeCategory);

  const filteredFAQs =
    activeCategory === "all"
      ? faqs
      : faqs.filter((f) => f.category === activeCategory);

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 flex items-center">
            <MessageCircle className="w-7 h-7 mr-3 text-blue-600" />
            AI Marine Intelligence Assistant
          </h2>
          <p className="text-gray-600">
            Natural language queries, data analysis, and intelligent insights
            for marine hazard management
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-sm text-gray-600">AI System Online</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-2">
          <Card className="h-[600px] flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <h3 className="font-semibold flex items-center">
                <MessageCircle className="w-5 h-5 mr-2 text-blue-600" />
                Conversation
              </h3>
            </div>

            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.sender === "user"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] p-4 rounded-lg ${
                        message.sender === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      <div className="text-sm leading-relaxed">
                        {message.text}
                      </div>
                      <div
                        className={`text-xs mt-2 ${
                          message.sender === "user"
                            ? "text-blue-200"
                            : "text-gray-500"
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString()}
                        {message.type && (
                          <Badge
                            variant="outline"
                            className="ml-2 text-xs text-white"
                          >
                            {message.type}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="p-4 border-t border-gray-200">
              <div className="flex space-x-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about hazards, reports, analytics, or system status..."
                  onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                  className="flex-1"
                />
                <Button onClick={() => sendMessage()}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>

              {/* Quick Actions */}
              <div className="mt-3">
                <div className="text-xs text-gray-500 mb-2">Quick Actions:</div>
                <div className="flex flex-wrap gap-2">
                  {quickActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => sendMessage(action.query)}
                      className="text-xs"
                    >
                      {action.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Suggestions and FAQ Sidebar */}
        <div className="space-y-6">
          {/* Smart Suggestions */}
          <Card className="p-4">
            <h3 className="font-semibold mb-4 flex items-center">
              <Lightbulb className="w-5 h-5 mr-2 text-yellow-600" />
              Smart Suggestions
            </h3>

            <div className="mb-4">
              <div className="flex flex-wrap gap-1">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={
                      activeCategory === category ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => setActiveCategory(category)}
                    className="text-xs"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto">
              {filteredSuggestions.map((suggestion) => (
                <div
                  key={suggestion.id}
                  className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => sendMessage(suggestion.description)}
                >
                  <div className="flex items-start space-x-2">
                    <suggestion.icon className="w-4 h-4 mt-1 text-blue-600" />
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">
                        {suggestion.title}
                      </h4>
                      <p className="text-xs text-gray-600 mt-1">
                        {suggestion.description}
                      </p>
                      <Badge variant="outline" className="mt-2 text-xs">
                        {suggestion.category}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* FAQ Section */}
          <Card className="p-4">
            <h3 className="font-semibold mb-4 flex items-center">
              <HelpCircle className="w-5 h-5 mr-2 text-green-600" />
              Frequently Asked Questions
            </h3>

            <div className="mb-4">
              <div className="flex flex-wrap gap-1">
                {faqCategories.map((category) => (
                  <Button
                    key={category}
                    variant={
                      activeCategory === category ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => setActiveCategory(category)}
                    className="text-xs"
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-3 max-h-80 overflow-y-auto">
              {filteredFAQs.map((faq, index) => (
                <div key={index} className="border rounded-lg">
                  <div
                    className="p-3 cursor-pointer hover:bg-gray-50"
                    onClick={() => sendMessage(faq.question)}
                  >
                    <h4 className="font-medium text-sm text-gray-800">
                      {faq.question}
                    </h4>
                    <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                      {faq.answer}
                    </p>
                    <Badge variant="outline" className="mt-2 text-xs">
                      {faq.category}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Usage Statistics */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">
          AI Assistant Usage Statistics
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">1,247</div>
            <div className="text-sm text-gray-600">Queries Today</div>
            <div className="text-xs text-green-600">+18% vs yesterday</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">94%</div>
            <div className="text-sm text-gray-600">Query Success Rate</div>
            <div className="text-xs text-green-600">Above target</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">2.3s</div>
            <div className="text-sm text-gray-600">Avg Response Time</div>
            <div className="text-xs text-green-600">Optimal performance</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">156</div>
            <div className="text-sm text-gray-600">Active Users</div>
            <div className="text-xs text-blue-600">Across 12 organizations</div>
          </div>
        </div>
      </Card>
    </div>
  );
}
