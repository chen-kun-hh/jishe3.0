interface LoadingSpinnerProps {
  message?: string;
  text?: string;
  size?: 'sm' | 'md' | 'lg';
  height?: string;
}

export function LoadingSpinner({ 
  message, 
  text,
  size = 'md', 
  height 
}: LoadingSpinnerProps) {
  const displayText = text || message || '加载中...';
  const sizeClasses = {
    sm: 'w-6 h-6 border-2',
    md: 'w-12 h-12 border-4',
    lg: 'w-16 h-16 border-4',
  };

  const containerStyle = height ? { height, minHeight: height } : {};

  return (
    <div 
      className="flex flex-col items-center justify-center bg-ancient-cream/50 rounded-lg"
      style={containerStyle}
    >
      <div 
        className={`${sizeClasses[size]} border-ancient-brown/30 border-t-ancient-brown rounded-full animate-spin mb-4`}
      />
      <p className="text-ancient-brown">{displayText}</p>
    </div>
  );
}
