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
        __KAKAO_ADFIT_LOADING__?: Promise<void>;
    }
}

const KAKAO_ADFIT_SCRIPT_SRC = 'https://t1.daumcdn.net/kas/static/ba.min.js';

function ensureKakaoAdFitScriptLoaded(): Promise<void> {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
        return Promise.resolve();
    }

    if (window.__KAKAO_ADFIT_LOADING__) return window.__KAKAO_ADFIT_LOADING__;

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${KAKAO_ADFIT_SCRIPT_SRC}"]`);
    if (existing) {
        window.__KAKAO_ADFIT_LOADING__ = Promise.resolve();
        return window.__KAKAO_ADFIT_LOADING__;
    }

    window.__KAKAO_ADFIT_LOADING__ = new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.src = KAKAO_ADFIT_SCRIPT_SRC;
        script.async = true;
        script.type = 'text/javascript';
        script.onload = () => resolve();
        script.onerror = () => reject(new Error('Failed to load Kakao AdFit script'));
        document.head.appendChild(script);
    });

    return window.__KAKAO_ADFIT_LOADING__;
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
    const insRef = useRef<HTMLElement | null>(null);

    useEffect(() => {
        if (type === 'adsense') {
            try {
                const queue = (window.adsbygoogle = window.adsbygoogle || []);
                queue.push({});
            } catch (e) {
                console.error('AdSense error:', e);
            }
            return;
        }

        if (type !== 'adfit') return;

        let cancelled = false;

        // AdFit은 전역 스크립트(ba.min.js)가 DOM을 스캔해 <ins.kakao_ad_area>를 iframe으로 치환합니다.
        // 동시에 여러 배너를 렌더링하면 "첫 번째만 처리"되는 경우가 있어,
        // 각 배너의 ins를 '클론 교체'하여 스캐너가 새 요소로 인식하게 만들어 초기화를 유도합니다.
        ensureKakaoAdFitScriptLoaded()
            .then(() => {
                if (cancelled) return;

                // React commit 이후 확실한 타이밍 보장.
                requestAnimationFrame(() => {
                    if (cancelled) return;
                    const ins = insRef.current;
                    if (!ins) return;

                    // 이미 AdFit이 iframe으로 교체했다면(=ins가 제거됐거나 display 변경), 굳이 손대지 않음
                    // 하지만 "빈 공간"인 경우엔 아직 치환이 안 된 상태이므로 아래 로직이 동작.
                    const parent = ins.parentElement;
                    if (!parent) return;

                    // 클론 교체: 동일 속성의 새 <ins>로 바꿔서 AdFit이 동일 요소를 스킵하는 문제를 회피
                    const cloned = ins.cloneNode(true) as HTMLElement;
                    insRef.current = cloned;
                    parent.replaceChild(cloned, ins);

                    // ba.min.js가 로드된 뒤에 실행되더라도 내부적으로 즉시 스캔을 수행하는 경우가 많아
                    // 추가 트리거가 필요 없지만, 환경에 따라 늦게 렌더된 요소를 놓칠 수 있어
                    // microtask 한번 더 주어 안정성 확보.
                    queueMicrotask(() => {
                        if (cancelled) return;
                        const rerender = cloned.cloneNode(true) as HTMLElement;
                        const rerenderParent = cloned.parentElement;
                        if (!rerenderParent) return;
                        insRef.current = rerender;
                        rerenderParent.replaceChild(rerender, cloned);
                    });
                });
            })
            .catch((e) => {
                console.error('AdFit error:', e);
            });

        return () => {
            cancelled = true;
        };
    }, [type, adUnit, width, height]);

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
                ref={(el) => {
                    // React ref 타입 호환을 위해 콜백 ref 사용
                    insRef.current = el as unknown as HTMLElement | null;
                }}
                className="kakao_ad_area"
                style={{ display: 'none', width: '100%' }}
                data-ad-unit={adUnit}
                data-ad-width={width}
                data-ad-height={height}
                data-position={position}
            />
        </div>
    );
};

export default AdBanner;

