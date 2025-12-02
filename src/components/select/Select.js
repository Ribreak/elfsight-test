import styled from 'styled-components';
import { useState, useRef, useEffect } from 'react';
import { SelectIcon } from './SelectIcon';

export function Select({
  form,
  name,
  options,
  span = null,
  background = '#000',
  currentOption,
  onchange
}) {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef(null);

  const currOptLength = currentOption.length;

  const optionsArray = options.map((item, index) => {
    return (
      <StyledLi
        key={item}
        _selected={currentOption === item}
        onClick={() => handleSelect(item, index)}
      >
        {item}
      </StyledLi>
    );
  });

  let currentIcon = 'arrowDown';
  if (isOpen) {
    currentIcon = 'arrowUp';
  }
  if (currOptLength > 0) {
    currentIcon = 'close';
  }

  function handleClose() {
    onchange(name, '');
  }

  function handleClick() {
    setIsOpen(!isOpen);
  }

  function handleSelect(value) {
    setIsOpen(false);
    onchange(name, value);
  }

  useEffect(() => {
    function handleClick(e) {
      if (selectRef.current && !selectRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  });

  return (
    <StyledCustomSelect
      onClick={() => handleClick()}
      _span={span}
      _background={background}
      ref={selectRef}
      _isOpen={isOpen}
    >
      <StyledTitle _selected={currOptLength > 0}>
        {currOptLength > 0 ? currentOption : name}
        <SelectIcon
          iconType={currentIcon}
          top={12}
          right={8}
          onclick={() => handleClose()}
        />
      </StyledTitle>
      <input form={form} name={name} type="hidden" value={currentOption} />
      <StyledUl _isOpen={isOpen}>{optionsArray}</StyledUl>
    </StyledCustomSelect>
  );
}

const StyledCustomSelect = styled.div`
  min-width: 150px;
  height: 40px;
  position: relative;
  border: 1px solid #83bf46;
  border-radius: 8px;
  padding: 12px;
  color: #b3b3b3;
  cursor: pointer;
  ${({ _span }) => _span && `grid-column: span ${_span}`};
  background-color: ${({ _isOpen, _background }) =>
    _isOpen ? '#334466' : _background};
`;

const StyledTitle = styled.div`
  font-size: 16px;
  color: ${({ _selected }) => (_selected ? '#fff' : '#b3b3b3')};
`;

const StyledUl = styled.ul`
  ${({ _isOpen }) => (_isOpen ? 'display: flex;' : 'display:none;')};
  flex-direction: column;
  list-style-type: none;
  width: 100%;
  max-height: 158px;
  overflow-y: auto;
  position: absolute;
  left: 0;
  top: calc(100% + 5px);
  border-radius: 8px;
  box-shadow: 0 1px 4px 0 rgba(12, 12, 13, 0.05),
    0 1px 4px 0 rgba(12, 12, 13, 0.1);
  background-color: #fff;
  z-index: 1000;
  line-clamp: 5;
`;

const StyledLi = styled.li`
  height: 30px;
  padding: 8px;
  color: #1e1e1e;
  ${({ _selected }) => _selected && 'font-weight: 700;'};
  text-overflow: ellipsis;
  &:hover {
    background-color: rgba(131, 191, 70, 0.2);
  }
`;
