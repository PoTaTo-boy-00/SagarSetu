"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { MessageCircle, Send, X, Minimize2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  id: string;
  text: string;
  sender: "user" | "ai";
  timestamp: Date;
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hello! I'm your AI assistant for marine hazard analysis. I can help you query data, analyze patterns, and provide insights. What would you like to know?",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getAIResponse(input),
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
    }, 1000);
  };

  const getAIResponse = (query: string): string => {
    const lowercaseQuery = query.toLowerCase();

    if (lowercaseQuery.includes("oil spill")) {
      return "I found 12 unverified oil spill reports in Kerala from yesterday. 8 are clustered near Kochi port (13.04°N, 80.17°E). Satellite data shows potential oil slick matching citizen reports. Would you like me to generate a verification priority list?";
    } else if (
      lowercaseQuery.includes("high wave") ||
      lowercaseQuery.includes("waves")
    ) {
      return "Current high wave warnings show 15 citizen reports in Goa coastal areas. INCOIS buoy data confirms 3.2m wave heights. Public sentiment analysis shows 23% anxiety levels. Correlation with satellite data shows 89% accuracy. Should I prepare an alert escalation?";
    } else if (lowercaseQuery.includes("cyclone")) {
      return "Cyclone Biparjoy tracking shows 47 citizen reports correlating with satellite imagery. Wind speed reports vary from 85-120 kmph. Social media sentiment shows high concern (67% negative). Data confidence: 92%. Cross-validation with INCOIS sensors confirms trajectory.";
    } else {
      return 'I can help you analyze marine hazard data, correlate reports with satellite imagery, assess public sentiment, and suggest alert actions. Try asking about specific hazards like "oil spill reports in Kerala" or "high wave warnings in Goa".';
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    );
  }

  return (
    <Card
      className={`fixed bottom-6 right-6 w-96 bg-white shadow-xl transition-all ${
        isMinimized ? "h-14" : "h-96"
      }`}
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <h3 className="font-semibold">AI Marine Assistant</h3>
        </div>
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMinimized(!isMinimized)}
          >
            <Minimize2 className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {!isMinimized && (
        <>
          <ScrollArea className="h-64 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg text-sm ${
                      message.sender === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    <div>{message.text}</div>
                    <div
                      className={`text-xs mt-1 ${
                        message.sender === "user"
                          ? "text-blue-200"
                          : "text-gray-500"
                      }`}
                    >
                      {message.timestamp.toLocaleTimeString()}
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
                placeholder="Ask about hazards, reports, or analysis..."
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                className="flex-1"
              />
              <Button onClick={sendMessage} size="sm">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </>
      )}
    </Card>
  );
}
