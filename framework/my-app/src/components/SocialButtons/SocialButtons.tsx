interface SocialButtonsProps {
  onClick: (id: string) => void;
}

export function SocialButtons({ onClick }: SocialButtonsProps) {
  return (
    <div className="sign-buttons">
      <button type="button" id="btnMax" onClick={() => onClick('btnMax')}>
        Max
      </button>
      <button type="button" id="btnVk" onClick={() => onClick('btnVk')}>
        VK
      </button>
    </div>
  );
}
