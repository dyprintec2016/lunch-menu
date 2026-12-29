import { useState } from 'react';
import { RefreshCw, Utensils } from 'lucide-react';
import { DishIllustration } from './components/DishIllustration';
import { LUNCH_MENUS } from './data/menus';

function getNextMenuIndex(currentIndex: number | null): number {
  if (currentIndex === null) {
    return Math.floor(Math.random() * LUNCH_MENUS.length);
  }
  const offset = Math.floor(Math.random() * (LUNCH_MENUS.length - 1)) + 1;
  return (currentIndex + offset) % LUNCH_MENUS.length;
}

export default function App() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [pickCount, setPickCount] = useState(0);

  const selectedMenu = selectedIndex !== null ? LUNCH_MENUS[selectedIndex] : null;

  const handleRecommend = () => {
    setSelectedIndex((prev) => getNextMenuIndex(prev));
    setPickCount((prev) => prev + 1);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#f6f7f9] px-5 py-12 sm:px-8 sm:py-16">
      <div className="w-full max-w-2xl">
        <header className="mb-10 text-center sm:mb-12">
          <h1 className="text-balance text-4xl font-bold tracking-tight text-[#16191f] sm:text-5xl">
            오늘 뭐 먹지?
          </h1>
          <p className="mt-3 text-base text-[#5a6270] sm:text-lg">
            고민되는 점심 메뉴, 버튼 한 번으로 가볍게 골라 보세요.
          </p>
        </header>

        <section
          aria-live="polite"
          aria-atomic="true"
          className="rounded-3xl border border-[#e3e6ec] bg-white px-6 py-10 text-center shadow-[0_12px_36px_-24px_rgba(22,25,31,0.22)] sm:px-12 sm:py-14"
        >
          <div
            key={pickCount}
            className={`flex min-h-[248px] flex-col items-center justify-center ${
              pickCount > 0 ? 'animate-card-reveal' : ''
            }`}
          >
            <DishIllustration
              menuId={selectedMenu?.id ?? null}
              menuName={selectedMenu?.name}
              imageSrc={selectedMenu?.imageSrc}
              accentBg={selectedMenu?.accentBg}
              accentStroke={selectedMenu?.accentStroke}
            />

            {selectedMenu ? (
              <>
                <p className="mt-6 text-sm text-[#5a6270]">
                  <span>{selectedMenu.category}</span>
                  <span className="mx-2 text-[#c3c9d4]" aria-hidden="true">
                    ·
                  </span>
                  <span>{selectedMenu.mood}</span>
                </p>
                <h2 className="mt-2 inline-flex items-center justify-center gap-2.5 text-4xl font-bold tracking-tight text-[#16191f] sm:text-5xl">
                  <span aria-hidden="true" className="text-[0.95em] leading-none">
                    {selectedMenu.emoji}
                  </span>
                  <span>{selectedMenu.name}</span>
                </h2>
                <p className="mt-4 max-w-full whitespace-nowrap text-[15px] leading-relaxed text-[#5a6270] sm:text-base">
                  {selectedMenu.description}
                </p>
                <p className="mt-2 text-sm text-[#6b7382]">
                  <span>어울리는 음식</span>
                  <span className="mx-2 text-[#c3c9d4]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-medium text-[#3b4252]">{selectedMenu.pairing}</span>
                </p>
              </>
            ) : (
              <>
                <p className="mt-6 text-sm text-[#6b7382]">추천 대기 중</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#16191f] sm:text-3xl">
                  어떤 메뉴가 나올까요?
                </h2>
                <p className="mt-3 max-w-sm text-balance text-base leading-relaxed text-[#5a6270]">
                  아래 버튼을 누르면 10가지 메뉴 중 하나를 바로 골라 드립니다.
                </p>
              </>
            )}
          </div>
        </section>

        <div className="mt-6 flex justify-center sm:mt-8">
          <button
            type="button"
            onClick={handleRecommend}
            className="inline-flex min-h-[60px] w-full max-w-sm cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-2xl bg-[#c8431b] px-8 py-4 text-lg font-semibold text-white shadow-[0_10px_24px_-12px_rgba(200,67,27,0.65)] transition-all duration-150 ease-out hover:bg-[#b03915] active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c8431b]"
          >
            {selectedMenu ? (
              <RefreshCw className="h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <Utensils className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}
            <span>{selectedMenu ? '다른 메뉴 추천받기' : '메뉴 추천받기'}</span>
          </button>
        </div>

        <footer className="mt-12 border-t border-[#e5e8ee] pt-6 text-center">
          <p className="text-xs font-medium text-[#6b7382]">추천 후보 메뉴 10가지</p>
          <ul
            aria-label="추천 후보 메뉴 목록"
            className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-[#6b7382]"
          >
            {LUNCH_MENUS.map((menu, index) => {
              const isSelected = selectedIndex === index;
              return (
                <li
                  key={menu.id}
                  className={
                    isSelected
                      ? 'font-semibold text-[#c8431b] underline decoration-[#c8431b] decoration-2 underline-offset-4'
                      : 'transition-colors duration-150'
                  }
                  aria-current={isSelected ? 'true' : undefined}
                >
                  {menu.name}
                </li>
              );
            })}
          </ul>
        </footer>
      </div>
    </main>
  );
}
