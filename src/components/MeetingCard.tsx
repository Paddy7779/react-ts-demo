import React from 'react';
import { Button, Tag } from 'antd';
import { MoreOutlined, DoubleRightOutlined } from '@ant-design/icons';

interface MeetingCardProps {
  titlePrefix: string;
  titleSuffix: string;
  status: 'in_progress' | 'paused' | 'not_started';
  gameType: string;
  gameName: string;
  startTime: string;
  endTime: string;
  roomInfo: string;
  hostAvatars: string[];
  coHostAvatars: string[];
}

const MeetingCard: React.FC<MeetingCardProps> = ({
  titlePrefix,
  titleSuffix,
  status,
  gameType,
  gameName,
  startTime,
  endTime,
  roomInfo,
  hostAvatars,
  coHostAvatars
}) => {
  const getStatusColor = () => {
    switch (status) {
      case 'in_progress':
        return '#53c31b';
      case 'paused':
        return '#6078ff';
      case 'not_started':
        return '#e3b015';
      default:
        return '#d9d9d9';
    }
  };

  const getButtonText = () => {
    switch (status) {
      case 'in_progress':
        return '进入直播';
      case 'paused':
        return '继续直播';
      case 'not_started':
        return '开始直播';
      default:
        return '查看';
    }
  };

  return (
    <div
      style={{
        height: '116px',
        maxWidth: '1200px',
        borderLeft: `5px solid ${getStatusColor()}`,
        backgroundColor: '#fff',
        borderRadius: '4px',
        marginBottom: '16px',
        display: 'flex',
        alignItems: 'center',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.09)',
        overflow: 'hidden'
      }}
    >
      {/* 第一部分：游戏信息、会议标题、创建者协作者 */}
      <div style={{ flex: 1, minWidth: '350px', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div style={{ marginBottom: '10px' }}>
          <Tag style={{ backgroundColor: '#e6e8f2', color: '#2a4096', borderRadius: '4px', marginRight: '10px' }}>{gameType}</Tag>
          <Tag style={{ backgroundColor: '#f4d7c2', color: '#a85212', borderRadius: '45px' }}>{gameName}</Tag>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
          <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#000' }}>{titlePrefix}</span>
          <DoubleRightOutlined style={{ color: '#919191', margin: '0 8px' }} />
          <span style={{ fontSize: '14px', color: '#2a4096' }}>{titleSuffix}</span>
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
          <span style={{ color: '#919191', fontSize: '12px' }}>协作者</span>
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
      <div style={{ width: '1px', height: '84px', backgroundColor: '#f0f0f0' }}></div>

      {/* 第二部分：时间信息 */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '14px' }}>{startTime}</div>
          <div style={{ width: '1px', height: '16px', backgroundColor: '#919191', margin: '4px auto' }}></div>
          <div style={{ fontSize: '14px' }}>{endTime}</div>
        </div>
      </div>

      {/* 竖线分隔 */}
      <div style={{ width: '1px', height: '84px', backgroundColor: '#f0f0f0' }}></div>

      {/* 第三部分：房间信息 */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ fontSize: '14px' }}>{roomInfo}</div>
      </div>

      {/* 竖线分隔 */}
      <div style={{ width: '1px', height: '84px', backgroundColor: '#f0f0f0' }}></div>

      {/* 第四部分：操作按钮 */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px' }}>
        <Button
          size="middle"
          type={status === 'in_progress' ? 'primary' : 'default'}
          style={{
            backgroundColor: status === 'in_progress' ? '#2a4096' : '#fff',
            color: status === 'in_progress' ? '#fff' : '#2a4096',
            borderColor: '#2a4096'
          }}
          onMouseEnter={(e) => {
            const target = e.currentTarget;
            target.style.borderColor = '#2a4096';
          }}
          onMouseLeave={(e) => {
            const target = e.currentTarget;
            target.style.borderColor = status === 'in_progress' ? '#2a4096' : '#d9d9d9';
          }}
        >{getButtonText()}</Button>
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
  );
};

export default MeetingCard;