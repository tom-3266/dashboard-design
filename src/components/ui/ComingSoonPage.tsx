"use client";

import { useState, useEffect } from "react";
import { Construction, Zap, Clock, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface ComingSoonPageProps {
  title: string;
  description?: string;
  estimatedTime?: string;
}

export function ComingSoonPage({
  title,
  description = "This feature is currently under development",
  estimatedTime = "Coming soon"
}: ComingSoonPageProps) {
  const [progress, setProgress] = useState(0);
  const [animationStep, setAnimationStep] = useState(0);

  useEffect(() => {
    // Animated progress bar
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 75) return 75; // Don't complete to 100%
        return prev + Math.random() * 2;
      });
    }, 100);

    // Construction animation steps
    const animationInterval = setInterval(() => {
      setAnimationStep(prev => (prev + 1) % 3);
    }, 1000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(animationInterval);
    };
  }, []);

  const getAnimatedIcon = () => {
    const baseClasses = "h-12 w-12 text-blue-500 transition-transform duration-500";
    const rotation = animationStep * 15; // Rotate slightly for animation

    return (
      <Construction
        className={`${baseClasses}`}
        style={{ transform: `rotate(${rotation}deg)` }}
      />
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900 p-4">
      <Card className="w-full max-w-2xl shadow-xl border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
        <CardContent className="p-12 text-center space-y-8">
          {/* Animated Icon */}
          <div className="flex justify-center">
            <div className="relative">
              {getAnimatedIcon()}

              {/* Sparkle animation */}
              <div className="absolute -top-2 -right-2 animate-pulse">
                <Zap className="h-4 w-4 text-yellow-400" />
              </div>
              <div className="absolute -bottom-1 -left-2 animate-pulse delay-300">
                <Zap className="h-3 w-3 text-yellow-400" />
              </div>
            </div>
          </div>

          {/* Title */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {title}
            </h1>
            <div className="flex items-center justify-center gap-2 text-blue-600 dark:text-blue-400">
              <Clock className="h-5 w-5" />
              <span className="text-lg font-medium">{estimatedTime}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-md mx-auto leading-relaxed">
            {description}
          </p>

          {/* Animated Progress */}
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
              <span>Development Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress
              value={progress}
              className="h-3 bg-gray-200 dark:bg-gray-700"
            />
          </div>

          {/* Status Messages */}
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-3 text-green-600 dark:text-green-400">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Working on it...</span>
            </div>

            <div className="text-xs text-gray-500 dark:text-gray-400">
              We're building something amazing for you!
            </div>
          </div>

          {/* Floating Elements */}
          <div className="relative">
            {/* Animated dots */}
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-2 h-2 bg-blue-400 rounded-full animate-bounce opacity-60`}
                style={{
                  left: `${30 + i * 20}%`,
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: '1.5s'
                }}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ComingSoonPage;