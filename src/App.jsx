
import './App.css'
import React, { useState } from "react";
import { lightTheme, darkTheme } from "./theme/themes";
import buildTheme from "./theme/buildTheme";
import { brands } from "./theme/brands";
import {
  ConfigProvider,
  theme,
  Button,
  Input,
  Select,
  Dropdown,
  Menu,
  List,
  Card,
  Switch,
  Tabs,
  Table,
  Modal,
  Checkbox,
  Radio,
  DatePicker,
  Slider,
  Tooltip,
  Tag,
  Space,
} from "antd";

export default function App() {

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState("light");
  const [direction, setDirection] = useState("ltr");
  const [brand, setBrand] = useState(brands.default);


  return (
    <ConfigProvider
      theme={buildTheme(mode, direction, brand)}
      direction={direction}
    >
      <Space>
        <Switch
          checked={mode === "dark"}
          onChange={(checked) => setMode(checked ? "dark" : "light")}
        />
        Dark

        <Switch
          checked={direction === "rtl"}
          onChange={(checked) => setDirection(checked ? "rtl" : "ltr")}
        />
        RTL

        <Select
          defaultValue="default"
          style={{ width: 150 }}
          onChange={(val) => setBrand(brands[val])}
          options={Object.keys(brands).map((key) => ({
            value: key,
            label: key.charAt(0).toUpperCase() + key.slice(1),
          }))}
        />


      </Space>
      <div style={{ padding: 24 }}>


        <Space wrap size="large">
          <Button type="primary">Primary</Button>
          <Button>Default</Button>
          <Button danger>Danger</Button>
          <Tooltip title="Tooltip text">
            <Button>Hover me</Button>
          </Tooltip>
        </Space>

        <Card title="Inputs" style={{ marginTop: 24 }}>
          <Space direction="vertical" style={{ width: 300 }}>
            <Input placeholder="Text input" />
            <Select
              defaultValue="1"
              options={[
                { value: "1", label: "Option One" },
                { value: "2", label: "Option Two" },
              ]}
            />
            <DatePicker style={{ width: "100%" }} />
            <Slider defaultValue={30} />
          </Space>
        </Card>

        <Card title="Selection" style={{ marginTop: 24 }}>
          <Space direction="vertical">
            <Checkbox>Checkbox</Checkbox>
            <Radio.Group defaultValue="a">
              <Radio value="a">A</Radio>
              <Radio value="b">B</Radio>
            </Radio.Group>
            <Tag color="blue">Tag</Tag>
          </Space>
        </Card>

        <Card title="Dropdown & List" style={{ marginTop: 24 }}>
          <Dropdown
            menu={{
              items: [
                { key: "1", label: "Menu Item 1" },
                { key: "2", label: "Menu Item 2" },
              ],
            }}
          >
            <Button>Open Dropdown</Button>
          </Dropdown>

          <List
            style={{ marginTop: 16, width: 300 }}
            bordered
            dataSource={["Item One", "Item Two", "Item Three"]}
            renderItem={(item) => <List.Item>{item}</List.Item>}
          />
        </Card>

        <Card title="Tabs & Table" style={{ marginTop: 24 }}>
          <Tabs
            items={[
              { key: "1", label: "Tab 1", children: "Content 1" },
              { key: "2", label: "Tab 2", children: "Content 2" },
            ]}
          />

          <Table
            size="small"
            pagination={false}
            style={{ marginTop: 16 }}
            columns={[
              { title: "Name", dataIndex: "name" },
              { title: "Age", dataIndex: "age" },
            ]}
            dataSource={[
              { key: 1, name: "John", age: 32 },
              { key: 2, name: "Jane", age: 28 },
            ]}
          />
        </Card>

        <Card title="Modal" style={{ marginTop: 24 }}>
          <Button type="primary" onClick={() => setOpen(true)}>
            Open Modal
          </Button>
          <Modal
            open={open}
            onCancel={() => setOpen(false)}
            onOk={() => setOpen(false)}
            title="Themed Modal"
          >
            All colors, hover, active, focus are controlled by theme tokens.
          </Modal>
        </Card>
      </div>
    </ConfigProvider>
  );
}

