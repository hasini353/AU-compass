import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Info,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import compassEmblem from '../../assets/compass-emblem.svg';
import type {
  AssistantResponsePayload,
  MessageFeedback,
} from '../../types/conversation';
import { BankingInfoCard } from './BankingInfoCard';
import './AssistantResponseView.css';

export interface AssistantResponseViewProps {
  createdAt: string;
  response: AssistantResponsePayload;
  feedback?: MessageFeedback;
  isGenerating: boolean;
  onSelectFollowUp: (question: string) => void;
  onFeedback: (value: Exclude<MessageFeedback, null>) => void;
}

function buildPlainTextCopy(response: AssistantResponsePayload): string {
  const lines: string[] = [
    response.verificationLabel,
    `Category: ${response.category}`,
    '',
  ];

  for (const block of response.blocks) {
    if (block.type === 'heading') {
      lines.push(block.text, '');
    } else if (block.type === 'paragraph') {
      lines.push(block.text, '');
    } else if (block.type === 'list') {
      if (block.title) {
        lines.push(block.title);
      }
      block.items.forEach((item, idx) => {
        const prefix = block.ordered ? `${idx + 1}. ` : '- ';
        lines.push(`${prefix}${item}`);
      });
      lines.push('');
    } else if (block.type === 'table') {
      lines.push(block.headers.join(' | '));
      for (const row of block.rows) {
        lines.push(row.join(' | '));
      }
      lines.push('');
    } else if (block.type === 'cards') {
      for (const card of block.items) {
        lines.push(`[${card.title}] ${card.summary}`);
        if (card.highlights) {
          for (const h of card.highlights) {
            lines.push(`  • ${h.label}: ${h.value}`);
          }
        }
      }
      lines.push('');
    }
  }

  lines.push(response.verificationNote);
  return lines.join('\n');
}

export function AssistantResponseView({
  createdAt,
  response,
  feedback = null,
  isGenerating,
  onSelectFollowUp,
  onFeedback,
}: AssistantResponseViewProps) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'failed'>(
    'idle',
  );

  const handleCopy = async () => {
    const text = buildPlainTextCopy(response);
    try {
      if (
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function'
      ) {
        await navigator.clipboard.writeText(text);
        setCopyState('copied');
      } else {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(helper);
        setCopyState(ok ? 'copied' : 'failed');
      }
    } catch {
      setCopyState('failed');
    }

    window.setTimeout(() => setCopyState('idle'), 2000);
  };

  return (
    <article
      className="assistant-card"
      aria-label="AU Compass demonstration response"
    >
      <div className="assistant-card__header">
        <div className="assistant-card__identity">
          <img
            src={compassEmblem}
            alt=""
            className="assistant-card__emblem"
            width={22}
            height={22}
          />
          <span className="assistant-card__name">AU Compass</span>
          <span className="assistant-card__category">{response.category}</span>
        </div>

        <span className="assistant-card__time">{createdAt}</span>
      </div>

      <div
        className="assistant-card__demo-pill"
        role="note"
        title={response.verificationNote}
      >
        <span className="assistant-card__demo-dot" aria-hidden="true" />
        <span>{response.verificationLabel}</span>
      </div>

      <div className="assistant-card__body">
        {response.blocks.map((block, index) => {
          if (block.type === 'heading') {
            return (
              <h3 key={`h-${index}`} className="assistant-card__heading">
                {block.text}
              </h3>
            );
          }

          if (block.type === 'paragraph') {
            return (
              <p key={`p-${index}`} className="assistant-card__paragraph">
                {block.text}
              </p>
            );
          }

          if (block.type === 'list') {
            const ListTag = block.ordered ? 'ol' : 'ul';
            return (
              <div key={`l-${index}`} className="assistant-card__list-wrap">
                {block.title ? (
                  <span className="assistant-card__list-title">
                    {block.title}
                  </span>
                ) : null}
                <ListTag
                  className={`assistant-card__list ${
                    block.ordered
                      ? 'assistant-card__list--ordered'
                      : 'assistant-card__list--unordered'
                  }`}
                >
                  {block.items.map((item, itemIdx) => (
                    <li key={`li-${itemIdx}`}>{item}</li>
                  ))}
                </ListTag>
              </div>
            );
          }

          if (block.type === 'table') {
            return (
              <div key={`t-${index}`} className="assistant-card__table-wrap">
                <table className="assistant-card__table">
                  {block.caption ? (
                    <caption className="assistant-card__table-caption">
                      {block.caption}
                    </caption>
                  ) : null}
                  <thead>
                    <tr>
                      {block.headers.map((header) => (
                        <th key={header} scope="col">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, rowIdx) => (
                      <tr key={`row-${rowIdx}`}>
                        {row.map((cell, cellIdx) => (
                          <td key={`cell-${rowIdx}-${cellIdx}`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          return (
            <div key={`c-${index}`} className="assistant-card__cards-grid">
              {block.items.map((card) => (
                <BankingInfoCard key={card.id} card={card} />
              ))}
            </div>
          );
        })}
      </div>

      <div className="assistant-card__verification-note">
        <Info
          size={14}
          strokeWidth={2}
          className="assistant-card__verification-icon"
          aria-hidden="true"
        />
        <span>{response.verificationNote}</span>
      </div>

      <div className="assistant-card__actions">
        <div className="assistant-card__action-group">
          <button
            type="button"
            className={`assistant-card__action-btn${
              copyState === 'copied' ? ' assistant-card__action-btn--active' : ''
            }`}
            aria-label="Copy response text"
            onClick={handleCopy}
          >
            {copyState === 'copied' ? (
              <Check size={14} strokeWidth={2.2} aria-hidden="true" />
            ) : (
              <Copy size={14} strokeWidth={2} aria-hidden="true" />
            )}
            <span>
              {copyState === 'copied'
                ? 'Copied'
                : copyState === 'failed'
                  ? 'Copy unavailable'
                  : 'Copy response'}
            </span>
          </button>
        </div>

        <div
          className="assistant-card__action-group"
          role="group"
          aria-label="Response feedback"
        >
          <button
            type="button"
            className={`assistant-card__action-btn${
              feedback === 'helpful' ? ' assistant-card__action-btn--active' : ''
            }`}
            aria-pressed={feedback === 'helpful'}
            aria-label="Helpful"
            onClick={() => onFeedback('helpful')}
          >
            <ThumbsUp size={14} strokeWidth={2} aria-hidden="true" />
            <span>Helpful</span>
          </button>

          <button
            type="button"
            className={`assistant-card__action-btn${
              feedback === 'not_helpful'
                ? ' assistant-card__action-btn--active'
                : ''
            }`}
            aria-pressed={feedback === 'not_helpful'}
            aria-label="Not helpful"
            onClick={() => onFeedback('not_helpful')}
          >
            <ThumbsDown size={14} strokeWidth={2} aria-hidden="true" />
            <span>Not helpful</span>
          </button>

          {feedback ? (
            <span className="assistant-card__action-status" role="status">
              {feedback === 'helpful' ? 'Marked helpful' : 'Feedback noted'}
            </span>
          ) : null}
        </div>
      </div>

      {response.followUpQuestions.length > 0 ? (
        <div className="assistant-card__followups">
          <span className="assistant-card__followups-label">
            Suggested follow-up questions
          </span>
          <div className="assistant-card__followup-list">
            {response.followUpQuestions.map((question) => (
              <button
                key={question}
                type="button"
                className="assistant-card__followup-btn"
                disabled={isGenerating}
                onClick={() => onSelectFollowUp(question)}
              >
                <span>{question}</span>
                <ArrowUpRight size={13} strokeWidth={2.2} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </article>
  );
}
