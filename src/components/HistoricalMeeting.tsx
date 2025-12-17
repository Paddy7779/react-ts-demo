import React, { useState } from 'react';
import { Tag } from 'antd';
import { MoreOutlined, CaretRightOutlined } from '@ant-design/icons';

interface HistoricalMeetingItem {
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  roomInfo: string;
  operator: string;
}

interface HistoricalMeetingProps {
  gameType: string;
  gameName: string;
  title: string;
  dateRange: string;
  roomInfo: string;
  hostAvatars: string[];
  coHostAvatars: string[];
  meetings: HistoricalMeetingItem[];
}

const HistoricalMeeting: React.FC<HistoricalMeetingProps> = ({
  gameType,
  gameName,
  title,
  dateRange,
  roomInfo,
  hostAvatars,
  coHostAvatars,
  meetings
}) => {
  const [expanded, setExpanded] = useState(false);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);

  return (
    <div style={{
      marginBottom: '16px',
      width: '1200px',
      backgroundColor: '#fff',
      borderRadius: '4px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.09)',
      borderLeft: `5px solid #d9d9d9`,
    }}>
      {/* 折叠面板头部 */}
      <div
        style={{
          padding: '16px',
          cursor: meetings.length > 0 ? 'pointer' : 'default',
          display: 'flex',
          alignItems: 'center',
          height: '116px',
          boxSizing: 'border-box'
        }}
        onClick={() => meetings.length > 0 && setExpanded(!expanded)}
      >
        {/* 折叠/展开图标 */}
        <div style={{ marginRight: '16px', display: 'flex', alignItems: 'center', width: '24px' }}>
          {meetings.length > 0 ? (
            <div style={{
              width: expanded ? '16px' : '24px',
              height: expanded ? '24px' : '16px',
              borderRadius: '8px',
              border: '1px solid #ececec',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              transition: 'width 0.3s ease, height 0.3s ease'
            }}>
              <CaretRightOutlined
                style={{
                  fontSize: '14px',
                  color: '#b5b5b5',
                  transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)',
                  transition: 'transform 0.3s ease'
                }}
              />
            </div>
          ) : null}
        </div>
        {/* 第一部分：游戏信息和标题 */}
        <div style={{ flex: 1, minWidth: '350px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '84px' }}>
          <div style={{ marginBottom: '6px' }}>
            <Tag style={{ backgroundColor: '#e6e8f2', color: '#2a4096', borderRadius: '4px', marginRight: '10px' }}>{gameType}</Tag>
            <Tag style={{ backgroundColor: '#f4d7c2', color: '#a85212', borderRadius: '45px' }}>{gameName}</Tag>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '6px' }}>
            <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#000' }}>{title}</span>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', height: '22px' }}>
            <span style={{ color: '#919191', fontSize: '12px' }}>创建者</span>
            {hostAvatars.slice(0, 4).map((_, index) => (
              <img
                key={`host-${index}`}
                src="https://q8.itc.cn/q_70/images03/20250114/d9d8d1106f454c2b83ea395927bfc020.jpeg"
                alt={`host-${index}`}
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  display: 'inline-block',
                  marginLeft: index > 0 ? '-8px' : '0',
                  objectFit: 'cover',
                  zIndex: hostAvatars.length - index
                }}
              />
            ))}
            {hostAvatars.length > 4 && (
              <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: '#dddddd',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '10px',
                color: '#919191',
                marginLeft: '-8px',
                zIndex: 1
              }}>+{hostAvatars.length - 4}</div>
            )}
            <span style={{ margin: '0 8px', color: '#919191', fontSize: '12px' }}>协作者</span>
            {coHostAvatars.slice(0, 4).map((_, index) => (
              <img
                key={`cohost-${index}`}
                src="https://q8.itc.cn/q_70/images03/20250114/d9d8d1106f454c2b83ea395927bfc020.jpeg"
                alt={`cohost-${index}`}
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  display: 'inline-block',
                  marginLeft: index > 0 ? '-8px' : '0',
                  objectFit: 'cover',
                  zIndex: coHostAvatars.length - index
                }}
              />
            ))}
            {coHostAvatars.length > 4 && (
              <div style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: '#dddddd',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '10px',
                color: '#919191',
                marginLeft: '-8px',
                zIndex: 1
              }}>+{coHostAvatars.length - 4}</div>
            )}
          </div>
        </div>

        {/* 竖线分隔 */}
        <div style={{ width: '1px', height: '84px', backgroundColor: '#f0f0f0', margin: '0 16px' }}></div>

        {/* 第二部分：日期范围 */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ fontSize: '14px' }}>{dateRange}</div>
        </div>

        {/* 竖线分隔 */}
        <div style={{ width: '1px', height: '84px', backgroundColor: '#f0f0f0', margin: '0 16px' }}></div>

        {/* 第三部分：房间信息 */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ fontSize: '14px' }}>{roomInfo}</div>
        </div>

        {/* 竖线分隔 */}
        <div style={{ width: '1px', height: '84px', backgroundColor: '#f0f0f0', margin: '0 16px' }}></div>

        {/* 第四部分：操作 */}
        <div style={{ flex: 1, maxWidth: '120px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px' }}>
          {/* 更多按钮 */}
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            backgroundColor: '#e6e8f0',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'pointer'
          }}>
            <MoreOutlined style={{ color: '#2a4096', fontSize: '20px' }} />
          </div>
        </div>
      </div>

      {/* 折叠面板内容 */}
      <div style={{
        maxHeight: expanded ? '400px' : 0,
        overflowY: expanded ? 'auto' : 'hidden',
        borderTop: '1px solid #f0f0f0',
        opacity: expanded ? 1 : 0,
        transition: 'max-height 0.3s ease, opacity 0.2s ease'
      }}>
        <div style={{
          padding: expanded ? '16px 16px 0 16px' : '0 16px',
          transition: 'padding 0.3s ease'
        }}>
          {meetings.map((meeting) => (
            <div
              key={meeting.id}
              style={{
                height: expanded ? '46px' : 0,
                borderBottom: '1px solid #f0f0f0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: hoveredItemId === meeting.id ? '#f7f7fb' : 'transparent',
                opacity: expanded ? 1 : 0,
                transition: 'background-color 0.2s ease, height 0.3s ease, opacity 0.2s ease'
              }}
              onMouseEnter={() => setHoveredItemId(meeting.id)}
              onMouseLeave={() => setHoveredItemId(null)}
            >
              {/* 左侧占位符，与父级图标对齐 */}
              <div style={{ marginRight: '16px', width: '24px' }} />
              <div style={{ display: 'flex', flex: 1, gap: '16px' }}>
                <div style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  <div style={{ fontSize: '14px', color: '#1890ff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {meeting.title}
                  </div>
                </div>
                <div style={{ flex: 2, overflow: 'hidden', whiteSpace: 'nowrap' }}>
                  <div style={{ fontSize: '14px', color: '#8c8c8c', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    时间：{meeting.startTime} — {meeting.endTime}
                  </div>
                </div>
                <div style={{ flex: 1, overflow: 'hidden', whiteSpace: 'nowrap' }}>
                  <div style={{ fontSize: '14px', color: '#8c8c8c', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{meeting.roomInfo}</div>
                </div>
                <div style={{ flex: 1, overflow: 'hidden', whiteSpace: 'nowrap' }}>
                  <div style={{ fontSize: '14px', color: '#8c8c8c', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{meeting.operator}</div>
                </div>
                <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <div style={{ opacity: hoveredItemId === meeting.id ? 1 : 0, transition: 'opacity 0.2s ease' }}>
                    <MoreOutlined style={{ cursor: 'pointer' }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HistoricalMeeting;