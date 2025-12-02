import styled from 'styled-components';

export function FormButton({ action, color = '#fff', span, onclick }) {
  return (
    <StyledFormButton onClick={(e) => onclick(e)} _color={color} _span={span}>
      {action}
    </StyledFormButton>
  );
}

const StyledFormButton = styled.button`
  height: 40px;
  padding: 12px 20px;
  border-radius: 8px;
  color: ${({ _color }) => _color};
  border: 1px solid ${({ _color }) => _color};
  ${(_span) => _span && `grid-column: span ${_span}`};
  background-color: transparent;
  cursor: pointer;
  &:hover {
    color: #fff;
    background-color: ${({ _color }) => _color};
  }
`;
