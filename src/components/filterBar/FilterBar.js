import styled from 'styled-components';
import { Select } from '../select';
import { FormInput } from './FormInput';
import { FormButton } from './FormButton';
import { selectOptions } from './selectOptions';
import { useState } from 'react';
import { useData } from '../providers';

export function FilterBar() {
  const { apiURL, setApiURL, setActivePage } = useData();

  const [inputData, setInputData] = useState({
    status: '',
    gender: '',
    species: '',
    name: '',
    type: ''
  });
  const [baseURL, setBaseURL] = useState(apiURL);
  const formName = 'filters';

  function handleChange(name, value) {
    const validatedName = name.toLowerCase();
    setInputData({ ...inputData, [validatedName]: value });
  }

  function handleApplyClick(e) {
    e.preventDefault();

    const URLWithParams = new URL(baseURL);

    Object.entries(inputData)
      .filter((item) => item[1].length > 0)
      .forEach((item) => URLWithParams.searchParams.set(item[0], item[1]));
    setActivePage(0);
    setApiURL(URLWithParams);
  }

  function handleResetClick(e) {
    e.preventDefault();
    setInputData({
      status: '',
      gender: '',
      species: '',
      name: '',
      type: ''
    });
  }

  return (
    <StyledForm name={formName}>
      <Select
        form={formName}
        name="Status"
        span={2}
        options={selectOptions.statusOptions}
        background="#263750"
        currentOption={inputData.status}
        onchange={handleChange}
      />
      <Select
        form={formName}
        name="Gender"
        span={2}
        options={selectOptions.genderOptions}
        background="#263750"
        currentOption={inputData.gender}
        onchange={handleChange}
      />
      <Select
        form={formName}
        name="Species"
        span={2}
        options={selectOptions.speciesOptions}
        background="#263750"
        currentOption={inputData.species}
        onchange={handleChange}
      />
      <FormInput
        type="text"
        form={formName}
        name="Name"
        span={2}
        background="#263750"
        currentValue={inputData.name}
        value={inputData.name}
        onchange={handleChange}
      />
      <FormInput
        type="text"
        form={formName}
        name="Type"
        span={2}
        background="#263750"
        currentValue={inputData.type}
        value={inputData.type}
        onchange={handleChange}
      />
      <FormButton
        type="submit"
        action="Apply"
        color="#83BF46"
        onclick={handleApplyClick}
      />
      <FormButton
        type="reset"
        action="Reset"
        color="#FF5152"
        onclick={(e) => handleResetClick(e)}
      />
    </StyledForm>
  );
}

const StyledForm = styled.form`
  display: grid;
  grid-template-rows: repeat(2, 1fr);
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;

  @media (max-width: 530px) {
    display: flex;
    flex-direction: column;
    gap: 15px;
  }
`;
