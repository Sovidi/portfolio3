// 모듈
import React, { useEffect, useMemo, useRef, useState } from 'react';
import parse from 'html-react-parser';

// 훅
import useMatchMedia from '@/components/useMatchMedia.jsx';

// 컴포넌트
import { Section3_slide } from '@/components/section3_slide.jsx';

// 데이터
import { workbox } from '@/datas/works';

function Section3() {
  const [workMouseOn, setWorkMouseOn] = useState(1);
  const scrollContainerRef = useRef(null);
  const boxsRef = useRef([]);
  const brp = useMatchMedia(`(max-width:1300px)`);

  const reversedWorks = useMemo(() => {
    return workbox?.sort((a, b) => {
      return b?.id - a?.id;
    });
  }, []);

  const filteredItem = useMemo(() => {
    return workbox?.filter(item => item.id == workMouseOn);
  }, [workMouseOn]);

  // 이미지 경로가 string 일때
  const srcIsString = () => {
    if (typeof filteredItem?.[0]?.src === 'string') {
      return true;
    } else {
      return false;
    }
  };

  const workMouseAdd = str => {
    setWorkMouseOn(str);
  };

  const scrolling = idx => {
    scrollContainerRef?.current?.scrollTo({
      top: boxsRef?.current?.[idx]?.offsetTop - `${brp ? 500 : 200}`,
      behavior: 'smooth',
    });
  };

  return (
    <section className='section section3 relative h-screen'>
      <div className='sec1'>
        <div className='title flex h-fit w-full flex-col items-center'>
          <strong>Works</strong>
          {srcIsString() ? (
            <figure>
              {/* <!-- <img src={workSrc}/> --> */}
              <div className={`aspect-[16/9] !bg-cover bg-no-repeat !transition-none`} style={{ 'background-image': `url(${filteredItem?.[0]?.src})` }}></div>
            </figure>
          ) : (
            <div className={`mt-[5%] h-full w-full`}>
              <Section3_slide data={filteredItem?.[0]?.src} />
              {/* <span>{filteredItem?.[0]?.name}</span> */}
            </div>
          )}
        </div>
      </div>
      <div ref={scrollContainerRef} className={`sec2 !justify-start overflow-y-scroll`}>
        <div className='works my-[10px]'>
          {reversedWorks?.map((item, idx) => (
            <div
              ref={el => (boxsRef.current[idx] = el)}
              className={`workbox !h-[350px] flex-shrink-0 gap-[10px] max-brp:!h-[150px] max-brp:!w-[90%] ${item.id == filteredItem?.[0]?.id ? 'active' : ''}`}
              onMouseOver={() => {
                workMouseAdd(item.id);
                scrolling(idx);
              }}
              onMouseEnter={() => {
                workMouseAdd(item.id);
                scrolling(idx);
              }}
            >
              <div className='text'>
                <strong className={`${item.expired ? 'line-through' : ''}`}>{item.name}</strong>
                <span className={`${item.expired ? 'line-through' : ''} leading-[1.2]`}>{parse(item.desc)}</span>
                <p className={`${item.expired ? 'line-through' : ''} mt-[8px]`}>{item.skills}</p>
              </div>
              <div className={`links flex-col ${brp ? `gap-[4px]` : `gap-[10px]`} `}>
                {item?.downloads &&
                  item?.downloads?.map((downloadItem, idx) => (
                    <a href={downloadItem} className={`mainlink ${brp ? `!aspect-[1] !w-[20px]` : ``}`} target='_blank'>
                      <div className={`h-full w-full bg-[url('/assets/download_icon.svg')] bg-contain bg-center bg-no-repeat`}></div>
                    </a>
                  ))}
                {item?.githref && item?.githref && (
                  <a href={item.githref} className={`gitlink ${brp ? `!aspect-[1] !w-[20px]` : ``}`} target='_blank'>
                    <div className='gitlogoicon'></div>
                  </a>
                )}
                {item?.href &&
                  item?.href?.map((hrefItem, hrefKey) => (
                    <a href={hrefItem} className={`mainlink ${brp ? `!aspect-[1] !w-[20px]` : ``}`} target='_blank'>
                      <div className='mainlogoicon'></div>
                    </a>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* 네비게이터 */}
      {!brp && (
        <div className={`absolute right-[5%] top-[0px] flex h-full w-[30px] flex-col items-center justify-center gap-[10px]`}>
          {workbox?.map((item, idx) => {
            return <div className={`${workMouseOn === item?.id ? `h-[10px] w-[10px]` : `h-[4px] w-[4px]`} bg-[white] transition-all duration-[0.3s]`}></div>;
          })}
        </div>
      )}
    </section>
  );
}

export default Section3;
