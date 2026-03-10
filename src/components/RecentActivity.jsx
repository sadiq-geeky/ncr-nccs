import React from 'react';

export default function RecentActivity() {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-title">Recent Activity</div>
        <div className="card-action">View All</div>
      </div>

      <div className="timeline">
        <div className="timeline-item">
          <div className="timeline-content">
            <div className="timeline-header">
              <div className="timeline-title">Transfer Completed</div>
              <div className="timeline-time">2 hours ago</div>
            </div>
            <div className="timeline-desc">
              Transferred 500 KWD to account ending in 4567
            </div>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-content">
            <div className="timeline-header">
              <div className="timeline-title">Card Payment</div>
              <div className="timeline-time">5 hours ago</div>
            </div>
            <div className="timeline-desc">
              Payment of 125 KWD at Retail Store
            </div>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-content">
            <div className="timeline-header">
              <div className="timeline-title">ATM Withdrawal</div>
              <div className="timeline-time">1 day ago</div>
            </div>
            <div className="timeline-desc">
              Withdrew 200 KWD from ATM #1234
            </div>
          </div>
        </div>

        <div className="timeline-item">
          <div className="timeline-content">
            <div className="timeline-header">
              <div className="timeline-title">Salary Deposit</div>
              <div className="timeline-time">3 days ago</div>
            </div>
            <div className="timeline-desc">
              Salary credited: 1,000 KWD
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
