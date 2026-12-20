import React from 'react';
import { useLocation } from 'react-router-dom';
import { CircleUserRound, Users } from 'lucide-react';
import { orgs } from '../data.js';
import { PageHero, SectionHead, YearFold } from '../components/ui.jsx';

export default function About({ summary }) {
  const {hash} = useLocation();
  const [org, ...pastOrgs] = orgs;
  return <>
  <PageHero eyebrow="WHO WE ARE" title={<>아이디어를 움직이는 사람들,<br/><em>우리는 SHIFT입니다.</em></>} description="IT와 디지털 헬스케어를 중심으로 배우고, 연결하고, 세상에 필요한 변화를 만듭니다."/>
  <section className="section container about-intro"><div><SectionHead eyebrow="ABOUT SHIFT" title="배움에서 멈추지 않고, 함께 실행합니다."/><p className="body-copy">SHIFT는 전공과 학년의 경계를 넘어 기술로 더 나은 일상을 고민하는 디지털헬스케어학부 학술동아리입니다. 스터디에서 쌓은 지식을 프로젝트로 확장하고, 세미나와 커뮤니티 활동을 통해 서로의 성장을 연결합니다.</p><div className="stats"><div><b>1</b><span>함께한 기수</span></div><div><b>{summary?.member_count ?? 41}</b><span>누적 멤버</span></div><div><b>4</b><span>완료 프로젝트</span></div></div></div><div className="brand-graphic"><div className="brand-ring one"/><div className="brand-ring two"/><strong>SHIFT</strong><span className="brand-dot d1"/><span className="brand-dot d2"/><span className="brand-dot d3"/><img src="/shift-about-logo.jpg" alt="SHIFT 로고" onError={event => event.currentTarget.classList.add('image-missing')}/></div></section>
  <section className="section soft-section" id="org"><div className="container"><SectionHead eyebrow="ORGANIZATION" title="각자의 전문성으로, 하나의 방향을 만듭니다." text="SHIFT는 두 본부가 유기적으로 협업하며 운영됩니다."/><div id={`org-${org.year}`}><OrgChart org={org}/></div>{pastOrgs.length>0&&<div className="org-folds">{pastOrgs.map(o=><YearFold key={o.year} id={`org-${o.year}`} title={`${o.year}년 조직`} open={hash===`#org-${o.year}`}><OrgChart org={o}/></YearFold>)}</div>}</div></section>
  </>;
}

function OrgChart({org}){return <div className="org-chart"><div className="org-node chief"><span>LEADER</span><small>회장</small><b>{org.leader}</b></div><div className="org-line vertical"/><div className="org-node vice"><span>VICE LEADER</span><small>부회장</small><b>{org.vice}</b></div><div className="org-branches">{org.divisions.map(({name,desc,tone,icon:Icon,members})=><div className="org-branch" key={name}><div className={`org-node division ${tone}`}><Icon/><b>{name}</b><small>{desc}</small></div><div className="member-row">{members.map(x=><div className="member" key={x}><CircleUserRound/><span>{x}</span></div>)}</div></div>)}</div>{org.past.length>0&&<div className="org-node org-past"><div><b>함께한 운영진</b><small>{org.year}년 운영을 함께했습니다</small></div>{org.past.map(([name,division])=><div key={name}><b>{name}</b><small>{division}</small></div>)}</div>}{org.core.length>0&&<div className="org-node org-core"><Users/><b>코어 부원</b><small>프로그램 기획 · 운영 참여</small><div className="org-core-list">{org.core.map(([name,year])=><div key={name}><b>{name}</b><small>{year}학번</small></div>)}</div></div>}</div>}
