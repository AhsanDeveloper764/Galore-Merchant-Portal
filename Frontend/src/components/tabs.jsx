import { Tabs } from 'antd';

const CustomTab = ({itemTab = [] , onChange}) => {
  return <Tabs defaultActiveKey="1" items={itemTab} onChange={onChange} />;
}

const onChange = key => {
  console.log(key);
};


const TabXYZ = ({itemTabA}) => {
  return (
  <div>
    <CustomTab  itemTab={itemTabA} onChange={onChange} />
  </div>
  )
}
export default TabXYZ;
