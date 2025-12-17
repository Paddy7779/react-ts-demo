import './App.css'
import { ConfigProvider } from 'antd';
import MeetingCard from './components/MeetingCard';
import HistoricalMeeting from './components/HistoricalMeeting';

function App() {
  // 静态数据 - 进行中的会议
  const upcomingMeetings = [
    {
      titlePrefix: 'NGR流失访谈',
      titleSuffix: 'Product',
      status: 'in_progress' as const,
      gameType: '天美',
      gameName: '王者荣耀',
      startTime: '2024-10-11 18:00:00',
      endTime: '2024-10-11 19:00:00',
      roomInfo: '端手游体验室(深圳-D1-0445)',
      hostAvatars: ['1','2','3','4','5','6','7'],
      coHostAvatars: ['1','2','3','4','5','6','7'],
    },
    {
      titlePrefix: 'NGR流失访谈',
      titleSuffix: 'Day5 AM',
      status: 'paused' as const,
      gameType: '天美',
      gameName: '王者荣耀',
      startTime: '2024-10-11 18:00:00',
      endTime: '2024-10-11 19:00:00',
      roomInfo: '端手游体验室(深圳-D1-0445)',
      hostAvatars: ['1','2','3','4','5','6','7'],
      coHostAvatars: ['1','2','3','4','5','6','7']
    },
    {
      titlePrefix: 'NGR流失访谈',
      titleSuffix: 'Day5 AM',
      status: 'not_started' as const,
      gameType: '天美',
      gameName: '王者荣耀',
      startTime: '2024-10-11 18:00:00',
      endTime: '2024-10-11 19:00:00',
      roomInfo: '端手游体验室(深圳-D1-0445)',
      hostAvatars: ['1','2','3','4','5','6','7'],
      coHostAvatars: ['1','2','3','4','5','6','7']
    }
  ];

  // 静态数据 - 历史会议
  const historicalMeetings = [
    {
      gameType: '天美',
      gameName: '王者荣耀',
      title: 'NGR流失访谈',
      dateRange: '2024-08-19 to 2024-08-17',
      roomInfo: '端手游体验室(深圳-D1-0445)',
      hostAvatars: ['1','2','3','4','5','6','7'],
      coHostAvatars: ['1','2','3','4','5','6','7'],
      meetings: [
        {
          id: '1',
          title: 'NGR流失访谈NGR...',
          startTime: '2024-08-19 15:30',
          endTime: '2024-08-19 19:30',
          roomInfo: '端手游体验室(深圳-D1-0445)',
          operator: 'lucyyang(杨淇丹)'
        },
        {
          id: '2',
          title: 'NGR流失访谈(4)',
          startTime: '2024-08-19 15:30',
          endTime: '2024-08-19 19:30',
          roomInfo: '端手游体验室(深圳-D1-0445)',
          operator: 'lucyyang(杨淇丹)'
        },
        {
          id: '3',
          title: 'NGR流失访谈(3)',
          startTime: '2024-08-19 15:30',
          endTime: '2024-08-19 19:30',
          roomInfo: '端手游体验室(深圳-D1-0445)',
          operator: 'lucyyang(杨淇丹)'
        },
        {
          id: '4',
          title: 'NGR流失访谈(2)',
          startTime: '2024-08-19 15:30',
          endTime: '2024-08-19 19:30',
          roomInfo: '端手游体验室(深圳-D1-0445)',
          operator: 'lucyyang(杨淇丹)'
        },
        {
          id: '5',
          title: 'NGR流失访谈(1)',
          startTime: '2024-08-19 15:30',
          endTime: '2024-08-19 19:30',
          roomInfo: '端手游体验室(深圳-D1-0445)',
          operator: 'lucyyang(杨淇丹)'
        },
        {
          id: '6',
          title: 'test',
          startTime: '2024-08-19 15:30',
          endTime: '2024-08-19 19:30',
          roomInfo: '端手游体验室(深圳-D1-0445)',
          operator: 'lucyyang(杨淇丹)'
        }
      ]
    },
    {
      gameType: '天美',
      gameName: '王者荣耀',
      title: 'NGR流失访谈',
      dateRange: '2024-08-11 to 2024-08-16',
      roomInfo: '端手游体验室(深圳-D1-0445)',
      hostAvatars: ['1','2'],
      coHostAvatars: ['3','4','5'],
      meetings: []
    },
    {
      gameType: '天美',
      gameName: '王者荣耀',
      title: 'NGR流失访谈',
      dateRange: '2024-08-11 to 2024-08-14',
      roomInfo: '端手游体验室(深圳-D1-0445)',
      hostAvatars: ['1','2','3','4','5','6','7'],
      coHostAvatars: ['1','2','3','4','5','6','7'],
      meetings: []
    },
    {
      gameType: '天美',
      gameName: '王者荣耀',
      title: 'NGR流失访谈',
      dateRange: '2024-08-08 to 2024-08-10',
      roomInfo: '端手游体验室(深圳-D1-0445)',
      hostAvatars: ['1','2','3','4','5','6','7'],
      coHostAvatars: ['1','2','3','4','5','6','7'],
      meetings: []
    },
    {
      gameType: '天美',
      gameName: '王者荣耀',
      title: 'NGR流失访谈',
      dateRange: '2024-08-08 to 2024-08-10',
      roomInfo: '端手游体验室(深圳-D1-0445)',
      hostAvatars: ['1','2','3','4','5','6','7'],
      coHostAvatars: ['1','2','3','4','5','6','7'],
      meetings: []
    }
  ];

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
        },
      }}
    >
      <div className="app-container">
        <div className="header">
          <h1 style={{ fontSize: '18px', fontWeight: 'bold' }}>我的座谈会 ({new Date().toLocaleDateString()})</h1>
          <div className="search-box">
            <input type="text" placeholder="请输入关键词" />
          </div>
        </div>

        <div className="content">
          {/* 会议列表 */}
          {[
            { status: 'in_progress', label: '进行中' },
            { status: 'paused', label: '暂停中' },
            { status: 'not_started', label: '未开始' }
          ].map(({ status, label }, index) => (
            <div key={status} className="section">
              <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>{label}</h2>
              <MeetingCard {...upcomingMeetings[index]} />
            </div>
          ))}

          {/* 历史数据 */}
          <div className="section">
            <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>历史数据</h2>
            {historicalMeetings.map((meeting, index) => (
              <HistoricalMeeting key={index} {...meeting} />
            ))}
          </div>
        </div>
      </div>
    </ConfigProvider>
  )
}

export default App
