import React, { useState } from 'react';
import { CONTACT } from '../../constants/data';
import { codingStats } from '../../constants/codingStats';
import Icon from '../common/Icon';

function ProfileLink({ id }) {
  const profile = CONTACT.channels.find(channel => channel.id === id);
  return (
    <a className="profile-link" href={profile.href} target="_blank" rel="noreferrer">
      <img src={`/tech/${id}.png`} alt="" width="22" height="22" />
      {profile.label} <Icon name="external" size={16} />
    </a>
  );
}

function LeetCode() {
  const { solved, rating, contests } = codingStats.leetcode;
  const levels = Object.entries(solved);
  const total = levels.reduce((sum, [, count]) => sum + count, 0);

  return (
    <article className="coding-card">
      <ProfileLink id="leetcode" />
      <div className="metrics">
        <p><strong>{total}</strong>Problems solved</p>
        <p><strong>{rating.toLocaleString('en-US')}</strong>Contest rating</p>
        <p><strong>{contests}</strong>Contests</p>
      </div>
      <div className="difficulty-bar" aria-hidden="true">
        {levels.map(([level, count]) => <span key={level} style={{ flex: count }} />)}
      </div>
      <div className="difficulty-labels">
        {levels.map(([level, count]) => <p key={level}>{level} <b>{count}</b></p>)}
      </div>
    </article>
  );
}

function RatingChart({ contests }) {
  const [index, setIndex] = useState(contests.length - 1);
  const [round, rank, rating] = contests[index];
  const ratings = contests.map(contest => contest[2]);
  const low = Math.min(...ratings);
  const range = Math.max(...ratings) - low || 1;
  const points = ratings.map((value, i) => [
    100 * i / (ratings.length - 1),
    90 - 80 * (value - low) / range,
  ]);

  return (
    <div className="rating-chart">
      <div className="rating-line">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline points={points.map(point => point.join(',')).join(' ')} />
        </svg>
        {points.map(([x, y], i) => (
          <button key={contests[i][0]} style={{ left: x + '%', top: y + '%' }}
            aria-label={contests[i][0] + ', rating ' + ratings[i]}
            aria-pressed={i === index} onClick={() => setIndex(i)}
            onPointerEnter={event => { if (event.pointerType === 'mouse') setIndex(i); }} onFocus={() => setIndex(i)} />
        ))}
      </div>
      <p className="contest-result" aria-live="polite">
        <span>{round}</span> <span>Rank {rank.toLocaleString('en-US')}</span> <b>{rating.toLocaleString('en-US')} rating</b>
      </p>
    </div>
  );
}

function Codeforces() {
  const { rank, solved, contests } = codingStats.codeforces;
  return (
    <article className="coding-card">
      <ProfileLink id="codeforces" />
      <div className="metrics">
        <p><strong>{solved}</strong>Problems solved</p>
        <p><strong>{contests.at(-1)[2].toLocaleString('en-US')}</strong>{rank} rating</p>
        <p><strong>{contests.length}</strong>Rated contests</p>
      </div>
      <RatingChart contests={contests} />
    </article>
  );
}

export default function CodingProfiles() {
  const date = new Date(codingStats.updated).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  });
  const codechef = CONTACT.channels.find(channel => channel.id === 'codechef');

  return (
    <div className="about-block">
      <div className="coding-heading">
        <h3>Competitive programming</h3>
        <time dateTime={codingStats.updated}>As of {date}</time>
      </div>
      <div className="coding-grid">
        <LeetCode />
        <Codeforces />
      </div>
      <a className="codechef" href={codechef.href} target="_blank" rel="noreferrer">
        CodeChef <Icon name="external" size={15} />
      </a>
    </div>
  );
}
