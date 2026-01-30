import React, { useEffect, useRef } from 'react';

interface AdBannerProps {
    type: 'adsense' | 'adfit';
    position: 'top' | 'middle' | 'bottom';
    adSlot?: string;
    adUnit?: string;
    width?: string;
    height?: string;
}

declare global {
    interface Window {
        adsbygoogle: unknown[];
    }
}

const AdBanner: React.FC<AdBannerProps> = ({
                                               type,
                                               position,
                                               adSlot,
                                               adUnit,
                                               width = '320',
                                               height = '100'
                                           }) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (type === 'adsense') {
            try {
                (window.adsbygoogle = window.adsbygoogle || []).push({});
            } catch (e) {
                console.error('AdSense error:', e);
            }
        } else if (type === 'adfit') {
            // AdFit 스크립트 생성
            const script = document.createElement('script');
            script.src = "//t1.daumcdn.net/kas/static/ba.min.js";
            script.async = true;
            script.type = "text/javascript";

            // 중요: 기존 스크립트가 있다면 정리 후 추가 (안전장치)
            if (containerRef.current) {
                // 혹시 모를 기존 iframe/script 잔여물 제거
                const existingScript = containerRef.current.querySelector('script');
                if (existingScript) existingScript.remove();

                containerRef.current.appendChild(script);
            }

            return () => {
                // Clean-up: 컴포넌트 언마운트 시 스크립트 제거
                if (containerRef.current && script.parentNode === containerRef.current) {
                    containerRef.current.removeChild(script);
                }
                // AdFit 전역 객체는 브라우저 메모리에 남을 수 있어 완전 초기화는 어렵지만
                // DOM에서 스크립트를 제거하는 것만으로도 React 재렌더링 시 중복 실행을 방지하는 데 도움됨
            };
        }
    }, [type, position, adUnit, width, height]);

    if (type === 'adsense') {
        return (
            <div className={`ads-container ads-${position}`} style={{ minHeight: `${height}px`, display: 'flex', justifyContent: 'center' }}>
                <ins
                    className="adsbygoogle"
                    style={{ display: 'block', width: '100%' }}
                    data-ad-client="ca-pub-1660431670215659"
                    data-ad-slot={adSlot}
                    data-ad-format="auto"
                    data-full-width-responsive="true"
                />
            </div>
        );
    }

    // Kakao AdFit
    return (
        <div
            ref={containerRef}
            className={`ads-container ads-${position}`}
            style={{
                width: `${width}px`,
                height: `${height}px`,
                display: 'flex',
                justifyContent: 'center',
                margin: '0 auto'
            }}
        >
            <ins
                className="kakao_ad_area"
                style={{ display: 'none', width: '100%' }}
                data-ad-unit={adUnit}
                data-ad-width={width}
                data-ad-height={height}
                // 혹시 모를 식별 문제를 위해 data-position 추가 (AdFit 로직엔 영향 없으나 디버깅용)
                data-position={position}
            />
        </div>
    );
};

export default AdBanner;