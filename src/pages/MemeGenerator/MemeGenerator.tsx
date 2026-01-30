import React, { useState, useRef, useEffect, useCallback } from 'react';
import './MemeGenerator.css';
import AdBanner from '../../components/AdBanner/AdBanner';
import pic01 from '../../assets/preset/default-pic-01.png';
import pic02 from '../../assets/preset/default-pic-02.png';
import type { Template } from '../../constants/memeContent';
import { 
  TEMPLATES, 
  SEO_CONTENT, 
  PRIVACY_POLICY, 
  TERMS_OF_SERVICE, 
  ABOUT_CONTENT, 
  TECH_BLOG_CONTENT,
} from '../../constants/memeContent';

const PRESET_IMAGES = [pic01, pic02];

function MemeGenerator() {
  const [view, setView] = useState<'main' | 'privacy' | 'terms' | 'about' | 'blog'>('main');
  const [selectedTemplate, setSelectedTemplate] = useState<Template>(TEMPLATES[0]);
  const [inputs, setInputs] = useState<{ [key: string]: string }>(() => {
    const initialInputs: { [key: string]: string } = {
      '이름': '석현이',
      '운동': '운동',
      '자유 입력': '오늘 밈 많이 된다~'
    };
    // 모든 템플릿의 placeholder를 초기 값으로 포함 (필요시)
    TEMPLATES.forEach(t => {
      t.placeholders.forEach(p => {
        if (!initialInputs[p]) initialInputs[p] = '';
      });
    });
    return initialInputs;
  });
  const [image, setImage] = useState<string>(PRESET_IMAGES[0]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const canvasRef2 = useRef<HTMLCanvasElement>(null);

  const handleInputChange = (placeholder: string, value: string) => {
    setInputs(prev => ({ ...prev, [placeholder]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const drawMeme = useCallback(() => {
    const canvases = [canvasRef.current, canvasRef2.current];
    
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = image;
    img.onload = () => {
      canvases.forEach(canvas => {
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const baseCanvasWidth = 800;
        const scale = baseCanvasWidth / img.width;
        canvas.width = baseCanvasWidth;
        canvas.height = img.height * scale;

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        let memeText = selectedTemplate.text;
        if (memeText.includes('{custom}')) {
          memeText = inputs['자유 입력'] || '';
        } else {
          selectedTemplate.placeholders.forEach(p => {
            memeText = memeText.replace(p === '이름' ? '{xxx}' : '{yy}', inputs[p] || '');
          });
        }

        const fontSize = Math.floor(canvas.width / 15);
        ctx.font = `bold ${fontSize}px 'Jua'`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        
        const x = canvas.width / 2;
        const maxWidth = canvas.width * 0.9;
        const lineHeight = fontSize * 1.2;

        const paragraphs = memeText.split('\n');
        const lines: string[] = [];

        paragraphs.forEach(paragraph => {
          const words = paragraph.split(' ');
          let currentLine = '';

          words.forEach((word) => {
            const wordWidth = ctx.measureText(word).width;
            if (wordWidth > maxWidth) {
              if (currentLine) {
                lines.push(currentLine);
                currentLine = '';
              }
              for (const char of word) {
                const testLine = currentLine + char;
                if (ctx.measureText(testLine).width > maxWidth) {
                  lines.push(currentLine);
                  currentLine = char;
                } else {
                  currentLine = testLine;
                }
              }
            } else {
              const testLine = currentLine + (currentLine ? ' ' : '') + word;
              if (ctx.measureText(testLine).width > maxWidth) {
                lines.push(currentLine);
                currentLine = word;
              } else {
                currentLine = testLine;
              }
            }
          });
          if (currentLine) lines.push(currentLine);
        });

        const baseY = canvas.height - (canvas.height * 0.1);
        
        lines.reverse().forEach((line, index) => {
          const lineY = baseY - (index * lineHeight);

          ctx.strokeStyle = 'black';
          ctx.lineWidth = fontSize / 6;
          ctx.lineJoin = 'round';
          ctx.strokeText(line, x, lineY);

          ctx.shadowColor = 'rgba(0,0,0,0.5)';
          ctx.shadowBlur = 10;
          ctx.shadowOffsetX = 5;
          ctx.shadowOffsetY = 5;

          ctx.fillStyle = '#FFEB3B';
          ctx.fillText(line, x, lineY);
          
          ctx.shadowBlur = 0;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 0;
        });
      });
    };
  }, [image, selectedTemplate, inputs]);

  useEffect(() => {
    drawMeme();
  }, [drawMeme, view]);

  const downloadMeme = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `meme-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const shareMeme = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    try {
      canvas.toBlob(async (blob) => {
        if (!blob) {
          alert('이미지 생성에 실패했습니다.');
          return;
        }
        const file = new File([blob], `meme-${Date.now()}.png`, { type: 'image/png' });

        if (navigator.share) {
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            try {
              await navigator.share({
                files: [file],
                title: '오늘 밈 많이 된다~',
                text: '내가 만든 밈 어때?',
              });
            } catch (err: unknown) {
              if (err instanceof Error && err.name !== 'AbortError') {
                console.error('Error sharing:', err);
                alert('공유 도중 오류가 발생했습니다.');
              }
            }
          } else {
            alert('이 브라우저는 이미지 파일 공유를 지원하지 않습니다. 이미지를 다운로드해서 공유해주세요.');
          }
        } else {
          const isSecure = window.isSecureContext;
          if (!isSecure) {
            alert('보안 환경(HTTPS)이 아니어서 공유 기능을 사용할 수 없습니다. 이미지를 다운로드해서 공유해주세요.');
          } else {
            alert('이 브라우저는 공유 기능을 지원하지 않습니다. 이미지를 다운로드해서 공유해주세요.');
          }
        }
      }, 'image/png');
    } catch (error) {
      console.error('Error sharing:', error);
      alert('이미지 처리 중 오류가 발생했습니다.');
    }
  };

  const shareSite = async () => {
    const shareData = {
      title: '오늘 밈 많이 된다~',
      text: '김동현 선수의 밈 이미지를 직접 만들어보세요!',
      url: window.location.href,
    };

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(window.location.href);
      }
      
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        const isSecure = window.isSecureContext;
        if (!isSecure) {
          alert('보안 환경(HTTPS)이 아니어서 시스템 공유창을 열 수 없습니다. 대신 사이트 링크가 클립보드에 복사되었습니다!');
        } else {
          alert('사이트 링크가 클립보드에 복사되었습니다!');
        }
      }
    } catch (error) {
      console.error('Error sharing site:', error);
      alert('사이트 링크가 복사되었습니다!');
    }
  };

  const resetToDefaultImage = () => {
    setImage(PRESET_IMAGES[0]);
  };

  const renderContent = () => {
    switch (view) {
      case 'privacy':
        return (
          <div className="content-page">
            <h2>개인정보처리방침</h2>
            <pre>{PRIVACY_POLICY}</pre>
            <button onClick={() => setView('main')} className="button back-btn">홈으로 돌아가기</button>
          </div>
        );
      case 'terms':
        return (
          <div className="content-page">
            <h2>이용약관</h2>
            <pre>{TERMS_OF_SERVICE}</pre>
            <button onClick={() => setView('main')} className="button back-btn">홈으로 돌아가기</button>
          </div>
        );
      case 'about':
        return (
          <div className="content-page">
            <h2>사이트 소개</h2>
            <pre>{ABOUT_CONTENT}</pre>
            <button onClick={() => setView('main')} className="button back-btn">홈으로 돌아가기</button>
          </div>
        );
      case 'blog':
        return (
          <div className="content-page tech-blog">
            <h2>기술 블로그 및 개발 가이드</h2>
            {TECH_BLOG_CONTENT.map((post, idx) => (
              <article key={idx} className="blog-post">
                <h3>{post.title}</h3>
                {post.sections.map((section, sIdx) => (
                  section.type === 'code' ? (
                    <div key={sIdx} className="code-block">
                      <div className="code-lang">{section.language}</div>
                      <pre><code>{section.content}</code></pre>
                    </div>
                  ) : (
                    <p key={sIdx}>{section.content}</p>
                  )
                ))}
              </article>
            ))}
            <button onClick={() => setView('main')} className="button back-btn">오늘 밈 많이 된다~ 홈으로 돌아가기</button>
          </div>
        );
      default:
        return (
          <main>
            <div className="canvas-container">
              <canvas ref={canvasRef} className="meme-canvas" />
            </div>

            <section className="controls">
              <div className="preset-carousel">
                {PRESET_IMAGES.map((img, idx) => (
                  <div 
                    key={idx} 
                    className={`preset-item ${image === img ? 'active' : ''}`}
                    onClick={() => setImage(img)}
                  >
                    <img src={img} alt={`Preset ${idx + 1}`} />
                  </div>
                ))}
              </div>

              <div className="upload-section">
                <label htmlFor="image-upload" className="button upload-btn">
                  내 이미지로 밈 만들기
                </label>
                <input 
                  id="image-upload" 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageUpload} 
                  style={{ display: 'none' }} 
                />
                {!PRESET_IMAGES.includes(image) && (
                  <button onClick={resetToDefaultImage} className="button reset-btn">
                    기본 이미지로 돌리기
                  </button>
                )}
              </div>

              <div className="template-grid">
                {TEMPLATES.map(t => (
                  <button 
                    key={t.id} 
                    className={`template-btn ${selectedTemplate.id === t.id ? 'active' : ''}`}
                    onClick={() => setSelectedTemplate(t)}
                  >
                    {t.text.replace(/\{xxx\}|\{yy\}|\{custom\}/g, '...')}
                  </button>
                ))}
              </div>

              <div className="input-section">
                {selectedTemplate.placeholders.map(p => (
                  <div key={p} className="input-group">
                    <label>{p}</label>
                    <input 
                      type="text" 
                      value={inputs[p] || ''} 
                      onChange={(e) => handleInputChange(p, e.target.value)}
                      placeholder={`${p} 입력`}
                    />
                  </div>
                ))}
              </div>

              <div className="canvas-container duplicate">
                <canvas ref={canvasRef2} className="meme-canvas" />
              </div>

              <section className="ads-section middle">
                <AdBanner
                  type="adfit"
                  position="middle"
                  adUnit="DAN-EIQyXV1rSq1xOdwC"
                  width="320"
                  height="100"
                />
              </section>

              <div className="action-buttons">
                <button onClick={downloadMeme} className="button download-btn">이미지 다운로드</button>
                <button onClick={shareMeme} className="button share-btn">이미지 공유하기</button>
              </div>
              <div className="site-share-section">
                <button onClick={shareSite} className="button site-share-btn">오늘 밈 많이 된다~ 같이하기</button>
              </div>
            </section>

            <section className="ads-section bottom">
              <AdBanner 
                type="adfit" 
                position="bottom" 
                adUnit="DAN-EIQyXV1rSq1xOdwC" 
                width="320" 
                height="100" 
              />
            </section>

            <section className="seo-section">
              <p>{SEO_CONTENT}</p>
            </section>
          </main>
        );
    }
  };

  return (
    <div className="container">
      <section className="ads-section top">
        <AdBanner
          type="adfit"
          position="top"
          adUnit="DAN-EIQyXV1rSq1xOdwC"
          width="320"
          height="100"
        />
      </section>

      <header onClick={() => window.location.hash = '/'} style={{ cursor: 'pointer' }}>
        <h1>오늘 밈 많이 된다~</h1>
        <p>김동현 선수의 밈 이미지를 만들어보세요!</p>
      </header>

      {renderContent()}

      <footer>
        <p>&copy; 2026 오늘 밈 많이 된다~ All rights reserved.</p>
        <div className="footer-links">
          <span onClick={() => setView('privacy')}>개인정보처리방침</span>
          <span onClick={() => setView('terms')}>이용약관</span>
          <span onClick={() => setView('about')}>사이트 소개</span>
        </div>
        <div className="secret-links">
          <span onClick={() => setView('blog')} className="subtle-link">개발 가이드</span>
        </div>
      </footer>
    </div>
  );
}

export default MemeGenerator;
