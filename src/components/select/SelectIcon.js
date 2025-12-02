import styled from 'styled-components';
import { ReactComponent as ArrowDown } from '../../assets/arrow-down.svg';
import { ReactComponent as ArrowUp } from '../../assets/arrow-up.svg';
import { ReactComponent as Close } from '../../assets/close.svg';

export function SelectIcon({ iconType, top, right, onclick }) {
  const Icon = (() => {
    if (iconType === 'arrowDown') {
      return <ArrowDown width={16} height={16} stroke="#b2b2b2" />;
    }

    if (iconType === 'arrowUp') {
      return <ArrowUp width={16} height={16} stroke="#fff" />;
    }

    if (iconType === 'close') {
      return (
        <Close
          width={16}
          height={16}
          stroke="#fff"
          className="close-icon"
          onClick={() => onclick()}
        />
      );
    }

    return null;
  })();

  return (
    <IconContainer _top={top} _right={right}>
      {Icon}
    </IconContainer>
  );
}

const IconContainer = styled.div`
  position: absolute;
  top: ${({ _top }) => _top}px;
  right: ${({ _right }) => _right}px;
  .close-icon:hover path {
    stroke: #83bf46;
  }
`;
