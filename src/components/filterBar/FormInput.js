import styled from 'styled-components';

export function FormInput({
  form,
  type,
  name,
  value,
  onchange,
  span = null,
  background = '000'
}) {
  return (
    <StyledFormInput
      form={form}
      type={type}
      name={name}
      _span={span}
      _background={background}
      placeholder={name}
      value={value}
      onChange={(e) => onchange(e.target.name, e.target.value.toLowerCase())}
    />
  );
}

const StyledFormInput = styled.input`
  display: block;
  min-width: 150px;
  height: 40px;
  border: 1px solid #83bf46;
  border-radius: 8px;
  padding: 12px;
  color: #f5f5f5;
  font-size: 16px;
  ${({ _span }) => _span && `grid-column: span ${_span}`};
  background-color: ${({ _background }) => _background};
  text-overflow: ellipsis;

  &::placeholder {
    color: #b3b3b3;
  }
  &:focus {
    background-color: #334466;
  }
`;
