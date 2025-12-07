import React, { useState, useEffect, useRef } from 'react';
import './Countdown.css';

const Countdown = () => {
  // 倒计时总时长：10分钟 = 600秒
  const TOTAL_SECONDS = 600;
  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS);
  const [isExpired, setIsExpired] = useState(false);
  const [showExpiredMessage, setShowExpiredMessage] = useState(false);
  const intervalRef = useRef(null);
  const expiredTimeoutRef = useRef(null);

  useEffect(() => {
    // 启动倒计时
    const startCountdown = () => {
      setTimeLeft(TOTAL_SECONDS);
      setIsExpired(false);
      setShowExpiredMessage(false);

      // 清除之前的定时器
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (expiredTimeoutRef.current) {
        clearTimeout(expiredTimeoutRef.current);
      }

      // 每秒更新倒计时
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // 倒计时结束
            setIsExpired(true);
            setShowExpiredMessage(true);
            clearInterval(intervalRef.current);
            
            // 3秒后重新开始倒计时
            expiredTimeoutRef.current = setTimeout(() => {
              startCountdown();
            }, 3000);
            
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    };

    // 初始化倒计时
    startCountdown();

    // 清理函数
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (expiredTimeoutRef.current) {
        clearTimeout(expiredTimeoutRef.current);
      }
    };
  }, []);

  // 计算时间显示
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="countdown-page">
      <div className="container">
        <div className="countdown-card">
          <h1>Sports Meet Opening Ceremony Countdown</h1>
          {showExpiredMessage ? (
            <div className="expired-message">
              <h2>🎉 The Opening Ceremony Has Begun!</h2>
              <p>Wishing the Sports Meet a Complete Success!</p>
            </div>
          ) : (
            <>
              <p className="countdown-subtitle">Time until opening ceremony</p>
              <div className="countdown-display">
                <div className="time-unit">
                  <div className="time-value">{String(minutes).padStart(2, '0')}</div>
                  <div className="time-label">Min</div>
                </div>
                <div className="time-separator">:</div>
                <div className="time-unit">
                  <div className="time-value">{String(seconds).padStart(2, '0')}</div>
                  <div className="time-label">Sec</div>
                </div>
              </div>
              <div className="countdown-info">
                <p>Countdown will automatically cycle, 10 minutes each time</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Countdown;

