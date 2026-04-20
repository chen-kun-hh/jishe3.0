'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Volume2, VolumeX, X, ScrollText, GripVertical, Sparkles, BookOpen } from 'lucide-react';

interface Position {
  x: number;
  y: number;
}

export function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [position, setPosition] = useState<Position>({ x: 20, y: 100 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState<Position>({ x: 0, y: 0 });
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastSpokenText, setLastSpokenText] = useState('');
  const [currentVoice, setCurrentVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [emotion, setEmotion] = useState<'calm' | 'passionate' | 'mysterious'>('calm');
  
  const buttonRef = useRef<HTMLButtonElement>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  // 初始化语音合成
  useEffect(() => {
    if (typeof window !== 'undefined') {
      synthRef.current = window.speechSynthesis;
      
      // 加载可用语音
      const loadVoices = () => {
        const voices = synthRef.current?.getVoices() || [];
        // 优先选择中文语音
        const chineseVoice = voices.find(v => 
          v.lang.includes('zh') && (v.name.includes('Female') || v.name.includes('女'))
        ) || voices.find(v => v.lang.includes('zh'));
        setCurrentVoice(chineseVoice || voices[0]);
      };
      
      loadVoices();
      synthRef.current?.addEventListener('voiceschanged', loadVoices);
      
      return () => {
        synthRef.current?.removeEventListener('voiceschanged', loadVoices);
      };
    }
  }, []);

  // 根据情感设置语音参数
  const getEmotionParams = (emo: string) => {
    switch (emo) {
      case 'passionate':
        return { rate: 0.85, pitch: 1.1 }; // 激情：稍慢，音调略高
      case 'mysterious':
        return { rate: 0.75, pitch: 0.9 }; // 神秘：更慢，音调略低
      case 'calm':
      default:
        return { rate: 0.8, pitch: 1 }; // 平静：适中
    }
  };

  // 朗读文本
  const speak = useCallback((text: string) => {
    if (!synthRef.current || !isEnabled || !text || text === lastSpokenText) return;
    
    // 停止当前播放
    synthRef.current.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.volume = volume;
    
    const { rate, pitch } = getEmotionParams(emotion);
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.lang = 'zh-CN';
    
    if (currentVoice) {
      utterance.voice = currentVoice;
    }
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    synthRef.current.speak(utterance);
    setLastSpokenText(text);
    
    // 3秒后重置lastSpokenText，允许重复朗读
    setTimeout(() => setLastSpokenText(''), 3000);
  }, [isEnabled, volume, lastSpokenText, currentVoice, emotion]);

  // 点击事件处理
  useEffect(() => {
    if (!isEnabled) return;

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // 忽略助手自身的点击
      if (target.closest('.voice-assistant')) return;
      
      // 获取点击元素的文本内容
      let text = '';
      
      // 优先读取data-voice属性
      if (target.dataset.voice) {
        text = target.dataset.voice;
      } else {
        // 获取元素的文本内容
        text = target.innerText || target.textContent || '';
      }
      
      // 清理文本
      text = text.trim().replace(/\s+/g, ' ');
      
      // 限制长度，避免过长
      if (text.length > 150) {
        text = text.substring(0, 150) + '...';
      }
      
      if (text && text.length > 0) {
        speak(text);
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [isEnabled, speak]);

  // 拖动处理
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
    setIsDragging(true);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    
    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;
    
    // 限制在视窗内
    const maxX = window.innerWidth - 60;
    const maxY = window.innerHeight - 60;
    
    setPosition({
      x: Math.max(0, Math.min(newX, maxX)),
      y: Math.max(0, Math.min(newY, maxY))
    });
  }, [isDragging, dragOffset]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // 切换启用状态
  const toggleEnabled = () => {
    if (isEnabled) {
      // 关闭时停止朗读
      synthRef.current?.cancel();
      setIsSpeaking(false);
    }
    setIsEnabled(!isEnabled);
  };

  // 情感选项
  const emotionOptions = [
    { key: 'calm', label: '儒雅', icon: BookOpen, desc: '温文尔雅，娓娓道来' },
    { key: 'passionate', label: '激昂', icon: Sparkles, desc: '热情洋溢，慷慨激昂' },
    { key: 'mysterious', label: '神秘', icon: ScrollText, desc: '低沉神秘，引人入胜' },
  ] as const;

  return (
    <div className="voice-assistant">
      {/* 浮动按钮 */}
      <button
        ref={buttonRef}
        onMouseDown={handleMouseDown}
        onClick={() => !isDragging && setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          left: `${position.x}px`,
          top: `${position.y}px`,
          zIndex: 9999,
          cursor: isDragging ? 'grabbing' : 'grab'
        }}
        className={`
          w-16 h-16 rounded-full shadow-xl flex items-center justify-center
          transition-all duration-300 hover:scale-110
          ${isEnabled 
            ? isSpeaking 
              ? 'bg-gradient-to-br from-ancient-gold to-amber-600 animate-pulse shadow-amber-500/50' 
              : 'bg-gradient-to-br from-ancient-brown to-amber-800 shadow-amber-900/30'
            : 'bg-gradient-to-br from-gray-400 to-gray-600'
          }
        `}
        title="文化解说小助手"
      >
        <GripVertical className="w-4 h-4 text-white/40 absolute -left-1" />
        <div className="relative">
          {isEnabled ? (
            <Volume2 className={`w-7 h-7 text-white ${isSpeaking ? 'animate-bounce' : ''}`} />
          ) : (
            <VolumeX className="w-7 h-7 text-white" />
          )}
          {isSpeaking && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />
          )}
        </div>
      </button>

      {/* 设置面板 */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            left: `${Math.min(position.x + 70, window.innerWidth - 280)}px`,
            top: `${Math.min(position.y, window.innerHeight - 400)}px`,
            zIndex: 9999
          }}
          className="bg-gradient-to-b from-amber-50 to-orange-50 rounded-2xl shadow-2xl p-5 w-72 border-2 border-amber-200/50"
        >
          {/* 头部 */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <ScrollText className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="font-bold text-amber-900 block leading-tight">文化解说</span>
                <span className="text-xs text-amber-600">智能语音助手</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 hover:bg-amber-200/50 rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-amber-700" />
            </button>
          </div>

          {/* 开关 */}
          <div className="mb-5 p-3 bg-white/60 rounded-xl">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-sm font-medium text-amber-900">启用文化解说</span>
              <button
                onClick={toggleEnabled}
                className={`
                  w-14 h-7 rounded-full transition-all duration-300 relative
                  ${isEnabled ? 'bg-gradient-to-r from-amber-500 to-orange-500 shadow-inner' : 'bg-gray-300'}
                `}
              >
                <span
                  className={`
                    absolute top-1 w-5 h-5 bg-white rounded-full shadow-md transition-all duration-300
                    ${isEnabled ? 'left-8' : 'left-1'}
                  `}
                />
              </button>
            </label>
          </div>

          {/* 情感选择 */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-amber-900 mb-2">解说风格</label>
            <div className="space-y-2">
              {emotionOptions.map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.key}
                    onClick={() => setEmotion(opt.key)}
                    className={`
                      w-full p-2.5 rounded-xl flex items-center gap-3 transition-all
                      ${emotion === opt.key 
                        ? 'bg-gradient-to-r from-amber-200 to-orange-200 border-2 border-amber-400 shadow-inner' 
                        : 'bg-white/50 border-2 border-transparent hover:bg-white/80'
                      }
                    `}
                  >
                    <Icon className={`w-5 h-5 ${emotion === opt.key ? 'text-amber-700' : 'text-amber-500'}`} />
                    <div className="text-left">
                      <span className={`block text-sm font-medium ${emotion === opt.key ? 'text-amber-900' : 'text-amber-800'}`}>
                        {opt.label}
                      </span>
                      <span className="text-xs text-amber-600/70">{opt.desc}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 音量控制 */}
          <div className="mb-4 p-3 bg-white/60 rounded-xl">
            <label className="block text-sm font-medium text-amber-900 mb-2">
              音量大小
            </label>
            <div className="flex items-center gap-3">
              <VolumeX className="w-4 h-4 text-amber-400" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => setVolume(parseFloat(e.target.value))}
                className="flex-1 h-2 bg-amber-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
              />
              <Volume2 className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-center mt-1">
              <span className="text-xs text-amber-600">{Math.round(volume * 100)}%</span>
            </div>
          </div>

          {/* 说明 */}
          <div className="text-xs text-amber-700/70 bg-amber-100/50 p-3 rounded-xl border border-amber-200/50">
            <p className="mb-1">📖 {isEnabled ? '点击页面文字，听我将文化故事娓娓道来' : '开启后，让我为您讲述文化故事'}</p>
            <p className="text-amber-600/60">拖动图标可改变位置</p>
          </div>

          {/* 停止按钮 */}
          {isSpeaking && (
            <button
              onClick={() => {
                synthRef.current?.cancel();
                setIsSpeaking(false);
              }}
              className="mt-4 w-full py-2.5 bg-gradient-to-r from-red-400 to-red-500 text-white rounded-xl text-sm font-medium hover:from-red-500 hover:to-red-600 transition-all shadow-lg shadow-red-200"
            >
              停止解说
            </button>
          )}
        </div>
      )}
    </div>
  );
}
