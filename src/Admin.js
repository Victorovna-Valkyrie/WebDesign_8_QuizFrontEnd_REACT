import { Layout, Menu } from 'antd';
import { UserOutlined, VideoCameraOutlined } from '@ant-design/icons';
import React, { useMemo, useState, useEffect } from 'react';
import SearchUser from './components/SearchUser';
import UserTable from './components/UserTable';
import SearchQuestion from './components/SearchQuestion';
import QuestionTable from './components/QuestionTable';

const { Header, Footer, Sider, Content } = Layout;

// 生成随机中文名的函数
const generateRandomName = () => {
  const firstNames = ['小明', '小红', '小刚', '小丽', '小华', '小强', '小芳', '小军', '小燕', '小勇', 
                      '小霞', '小磊', '小琴', '小辉', '小玲', '小飞', '小兰', '小波', '小梅', '小涛'];
  const lastNames = ['王', '李', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴',
                     '徐', '孙', '胡', '朱', '高', '林', '何', '郭', '马', '罗'];
  
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  
  return `${lastName}${firstName} [TEST]`;
};

// 生成6位随机数密码
const generateRandomPassword = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// 生成指定数量的用户数据
const generateUsers = (count) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    date: new Date(Date.now() - Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    userName: generateRandomName(),
    password: generateRandomPassword()
  }));
};

// 生成计算机科学相关的测试题目
const generateCSQuestions = () => {
  return [
    {
      id: 1,
      question: '以下哪种数据结构遵循后进先出(LIFO)原则？',
      optiona: '队列',
      optionb: '栈',
      optionc: '链表',
      optiond: '树',
      answer: 'B',
    },
    {
      id: 2,
      question: '在TCP/IP协议中，IP协议工作在哪一层？',
      optiona: '应用层',
      optionb: '传输层',
      optionc: '网络层',
      optiond: '数据链路层',
      answer: 'C',
    },
    {
      id: 3,
      question: '以下哪个不是面向对象编程的基本特征？',
      optiona: '封装',
      optionb: '继承',
      optionc: '多态',
      optiond: '并发',
      answer: 'D',
    },
    {
      id: 4,
      question: '在数据库中，主键的作用是什么？',
      optiona: '唯一标识表中的每一行记录',
      optionb: '加快查询速度',
      optionc: '存储大量文本数据',
      optiond: '建立表之间的关联',
      answer: 'A',
    },
    {
      id: 5,
      question: 'HTTP状态码404表示什么含义？',
      optiona: '服务器内部错误',
      optionb: '请求成功',
      optionc: '未授权访问',
      optiond: '页面未找到',
      answer: 'D',
    },
    {
      id: 6,
      question: '在JavaScript中，typeof [] 返回什么值？',
      optiona: '"array"',
      optionb: '"object"',
      optionc: '"undefined"',
      optiond: '"null"',
      answer: 'B',
    },
    {
      id: 7,
      question: '以下哪种排序算法的时间复杂度最稳定？',
      optiona: '冒泡排序',
      optionb: '快速排序',
      optionc: '归并排序',
      optiond: '选择排序',
      answer: 'C',
    },
    {
      id: 8,
      question: '在HTML中，哪个标签用于定义内部样式表？',
      optiona: '<style>',
      optionb: '<script>',
      optionc: '<css>',
      optiond: '<link>',
      answer: 'A',
    },
    {
      id: 9,
      question: '以下哪个关键字用于在SQL中删除表中的数据？',
      optiona: 'DROP',
      optionb: 'REMOVE',
      optionc: 'DELETE',
      optiond: 'CLEAR',
      answer: 'C',
    },
    {
      id: 10,
      question: '在计算机网络中，DNS的主要作用是什么？',
      optiona: '加密数据传输',
      optionb: '域名解析',
      optionc: '路由选择',
      optiond: '防火墙保护',
      answer: 'B',
    },
    {
      id: 11,
      question: '以下哪个不是JavaScript的基本数据类型？',
      optiona: 'Number',
      optionb: 'String',
      optionc: 'Boolean',
      optiond: 'Array',
      answer: 'D',
    },
    {
      id: 12,
      question: '在操作系统中，进程和线程的主要区别是什么？',
      optiona: '进程占用更多内存',
      optionb: '线程不能独立运行',
      optionc: '进程是资源分配单位，线程是CPU调度单位',
      optiond: '线程没有优先级',
      answer: 'C',
    },
    {
      id: 13,
      question: '在CSS中，如何选择所有class为"example"的元素？',
      optiona: '#example',
      optionb: '.example',
      optionc: '*example',
      optiond: 'example',
      answer: 'B',
    },
    {
      id: 14,
      question: '以下哪个协议用于发送电子邮件？',
      optiona: 'HTTP',
      optionb: 'FTP',
      optionc: 'SMTP',
      optiond: 'TCP',
      answer: 'C',
    },
    {
      id: 15,
      question: '在Python中，列表和元组的主要区别是什么？',
      optiona: '列表有序，元组无序',
      optionb: '元组可以修改，列表不可修改',
      optionc: '列表可以修改，元组不可修改',
      optiond: '列表用圆括号，元组用方括号',
      answer: 'C',
    },
    {
      id: 16,
      question: '以下哪个不是关系型数据库？',
      optiona: 'MySQL',
      optionb: 'Oracle',
      optionc: 'MongoDB',
      optiond: 'PostgreSQL',
      answer: 'C',
    },
    {
      id: 17,
      question: '在软件工程中，MVC架构模式中的"C"代表什么？',
      optiona: 'Control',
      optionb: 'Controller',
      optionc: 'Code',
      optiond: 'Core',
      answer: 'B',
    },
    {
      id: 18,
      question: 'IPv4地址由多少位二进制数组成？',
      optiona: '16',
      optionb: '32',
      optionc: '64',
      optiond: '128',
      answer: 'B',
    },
    {
      id: 19,
      question: '以下哪个HTTP方法用于更新资源？',
      optiona: 'GET',
      optionb: 'POST',
      optionc: 'PUT',
      optiond: 'DELETE',
      answer: 'C',
    },
    {
      id: 20,
      question: '在Git版本控制系统中，哪个命令用于提交更改？',
      optiona: 'git push',
      optionb: 'git commit',
      optionc: 'git add',
      optiond: 'git pull',
      answer: 'B',
    }
  ];
};

const Admin = () => {
  const [selectedKey, setSelectedKey] = useState('1');

  // 从localStorage获取用户数据或生成初始数据
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem('quizUsers');
    if (savedUsers) {
      return JSON.parse(savedUsers);
    }
    // 生成20个用户数据
    const initialUsers = generateUsers(20);
    localStorage.setItem('quizUsers', JSON.stringify(initialUsers));
    return initialUsers;
  });

  // 从localStorage获取题目数据或生成初始数据
  const [questions, setQuestions] = useState(() => {
    const savedQuestions = localStorage.getItem('quizQuestions');
    if (savedQuestions) {
      return JSON.parse(savedQuestions);
    }
    // 生成20个计算机科学相关的测试题目
    const initialQuestions = generateCSQuestions();
    localStorage.setItem('quizQuestions', JSON.stringify(initialQuestions));
    return initialQuestions;
  });

  // 每次users变化时保存到localStorage
  useEffect(() => {
    localStorage.setItem('quizUsers', JSON.stringify(users));
  }, [users]);

  // 每次questions变化时保存到localStorage
  useEffect(() => {
    localStorage.setItem('quizQuestions', JSON.stringify(questions));
  }, [questions]);

  const [userKeyword, setUserKeyword] = useState('');
  const [questionKeyword, setQuestionKeyword] = useState('');

  const filteredUsers = useMemo(() => {
    const kw = userKeyword.trim().toLowerCase();
    if (!kw) return users;
    return users.filter(
      (u) =>
        u.userName.toLowerCase().includes(kw) ||
        u.userName.includes(kw) || // 支持中文搜索
        (u.date && u.date.toLowerCase().includes(kw))
    );
  }, [users, userKeyword]);

  const filteredQuestions = useMemo(() => {
    const kw = questionKeyword.trim().toLowerCase();
    if (!kw) return questions;
    return questions.filter(
      (q) =>
        q.question.toLowerCase().includes(kw) ||
        q.question.includes(kw) || // 支持中文搜索
        [q.optiona, q.optionb, q.optionc, q.optiond]
          .filter(Boolean)
          .some((opt) => opt.toLowerCase().includes(kw) || opt.includes(kw)) // 支持中文搜索
    );
  }, [questions, questionKeyword]);

  const addUser = (payload) => {
    const nextId = Math.max(0, ...users.map((u) => u.id)) + 1;
    setUsers([...users, { id: nextId, ...payload }]);
  };

  const updateUser = (id, payload) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...payload } : u)));
  };

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const addQuestion = (payload) => {
    const nextId = Math.max(0, ...questions.map((q) => q.id)) + 1;
    setQuestions([...questions, { id: nextId, ...payload }]);
  };

  const updateQuestion = (id, payload) => {
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, ...payload } : q)));
  };

  const deleteQuestion = (id) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ 
        backgroundColor: '#722ed1', 
        display: 'flex', 
        alignItems: 'center',
        padding: '0 24px'
      }}>
        <h1 style={{ 
          color: '#ffffff', 
          margin: 0,
          fontSize: '1.8rem',
          fontWeight: 'bold'
        }}>
          Quiz后台管理
        </h1>
      </Header>
      <Layout>
        <Sider 
          width={240}
          style={{ 
            backgroundColor: '#220740',
            minHeight: 'calc(100vh - 120px)'
          }}
        >
          <Menu
            theme="dark"
            mode="inline"
            defaultSelectedKeys={['1']}
            onClick={({ key }) => setSelectedKey(key)}
            items={[
              { key: '1', icon: <UserOutlined />, label: '用户管理' },
              { key: '2', icon: <VideoCameraOutlined />, label: '题目管理' },
            ]}
            style={{ 
              backgroundColor: '#220740',
              marginTop: '16px'
            }}
          />
        </Sider>
        <Content style={{ 
          padding: '24px', 
          backgroundColor: '#f9f0ff',
          minHeight: 'calc(100vh - 120px)'
        }}>
          {selectedKey === '1' && (
            <>
              <SearchUser
                onSearch={(kw) => setUserKeyword(kw || '')}
                onAdded={(user) => addUser(user)}
              />
              <UserTable
                data={filteredUsers}
                onDelete={deleteUser}
                onUpdate={updateUser}
              />
            </>
          )}
          {selectedKey === '2' && (
            <>
              <SearchQuestion
                onSearch={(kw) => setQuestionKeyword(kw || '')}
                onAdded={(q) => addQuestion(q)}
              />
              <QuestionTable
                data={filteredQuestions}
                onDelete={deleteQuestion}
                onUpdate={updateQuestion}
              />
            </>
          )}
        </Content>
      </Layout>
      <Footer style={{ 
        textAlign: 'center', 
        backgroundColor: '#ffffff',
        padding: '16px 0'
      }}>
        Quiz后台管理 ©2025 Created for demo
      </Footer>
    </Layout>
  );
};

export default Admin;