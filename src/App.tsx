import { useState } from 'react'
import './App.css'

type Page = 'rules' | 'cases'

type ToggleRuleState = {
  enabled: boolean
  tolerance: string
}

type AutoApprovalState = {
  enabled: boolean
  amountEnabled: boolean
  amountThreshold: string
  accuracyEnabled: boolean
  accuracyThreshold: string
}

type CaseStatus = 'Matched' | 'Needs review' | 'Auto approved'

type MockCase = {
  id: string
  company: string
  invoiceAmount: string
  ingestedAt: string
  matchedAt: string
  status: CaseStatus
  checksPassed: string
}

const initialHeaderRules: Record<string, ToggleRuleState> = {
  vendorName: { enabled: true, tolerance: 'close' },
  poNumber: { enabled: true, tolerance: 'exact' },
  invoiceTotal: { enabled: true, tolerance: '2%' },
}

const initialLineItemRules: Record<string, ToggleRuleState> = {
  quantity: { enabled: true, tolerance: '+/-5 units' },
  unitPrice: { enabled: true, tolerance: '+/-2%' },
  missingItem: { enabled: true, tolerance: 'flag' },
  extraItem: { enabled: true, tolerance: 'flag' },
}

const initialAutoApproval: AutoApprovalState = {
  enabled: true,
  amountEnabled: true,
  amountThreshold: '1000',
  accuracyEnabled: true,
  accuracyThreshold: '90',
}

const mockCases: MockCase[] = [
  {
    id: 'C-001',
    company: 'Acme Supplies',
    invoiceAmount: '$12,460.00',
    ingestedAt: '9:15 AM',
    matchedAt: '9:16 AM',
    status: 'Matched',
    checksPassed: '100%',
  },
  {
    id: 'C-002',
    company: 'Global Parts Inc',
    invoiceAmount: '$18,015.00',
    ingestedAt: '9:23 AM',
    matchedAt: '—',
    status: 'Needs review',
    checksPassed: '50%',
  },
  {
    id: 'C-003',
    company: 'TechSource LLC',
    invoiceAmount: '$16,780.00',
    ingestedAt: '9:28 AM',
    matchedAt: '9:30 AM',
    status: 'Matched',
    checksPassed: '100%',
  },
  {
    id: 'C-004',
    company: 'Office Essentials',
    invoiceAmount: '$3,240.75',
    ingestedAt: '9:31 AM',
    matchedAt: '—',
    status: 'Needs review',
    checksPassed: '40%',
  },
  {
    id: 'C-005',
    company: 'Small Vendor Co.',
    invoiceAmount: '$78.00',
    ingestedAt: '9:35 AM',
    matchedAt: '9:36 AM',
    status: 'Auto approved',
    checksPassed: '100%',
  },
]

function App() {
  const [page, setPage] = useState<Page>('rules')
  const [headerRules, setHeaderRules] = useState(initialHeaderRules)
  const [lineItemRules, setLineItemRules] = useState(initialLineItemRules)
  const [autoApproval, setAutoApproval] = useState(initialAutoApproval)

  const handleHeaderToggle = (key: keyof typeof headerRules) => {
    setHeaderRules((prev) => ({
      ...prev,
      [key]: { ...prev[key], enabled: !prev[key].enabled },
    }))
  }

  const handleHeaderToleranceChange = (key: keyof typeof headerRules, value: string) => {
    setHeaderRules((prev) => ({
      ...prev,
      [key]: { ...prev[key], tolerance: value },
    }))
  }

  const handleLineToggle = (key: keyof typeof lineItemRules) => {
    setLineItemRules((prev) => ({
      ...prev,
      [key]: { ...prev[key], enabled: !prev[key].enabled },
    }))
  }

  const handleLineToleranceChange = (key: keyof typeof lineItemRules, value: string) => {
    setLineItemRules((prev) => ({
      ...prev,
      [key]: { ...prev[key], tolerance: value },
    }))
  }

  const handleAutoApprovalToggle = () => {
    setAutoApproval((prev) => ({ ...prev, enabled: !prev.enabled }))
  }

  const handleSaveAndViewCases = () => {
    // In a real app this is where we would persist the configuration.
    // For this prototype, we simply navigate to the overview.
    setPage('cases')
  }

  const handleCancel = () => {
    setHeaderRules(initialHeaderRules)
    setLineItemRules(initialLineItemRules)
    setAutoApproval(initialAutoApproval)
  }

  if (page === 'cases') {
    const totalCases = mockCases.length
    const matchedCount = mockCases.filter((c) => c.status === 'Matched').length
    const reviewCount = mockCases.filter((c) => c.status === 'Needs review').length
    const autoApprovedCount = mockCases.filter((c) => c.status === 'Auto approved').length

    return (
      <div className="app-shell">
        <header className="app-header">
          <div className="app-header-title">PO Matching</div>
        </header>
        <main className="app-main">
          <div className="page-header">
            <div>
              <div className="page-title">Cases Overview</div>
              <p className="page-subtitle">Sample matched and review cases.</p>
            </div>
            <div className="button-row">
              <button className="btn btn-secondary" onClick={() => setPage('rules')}>
                Back to Rules
              </button>
            </div>
          </div>
          <section className="cases-placeholder">
            <div className="cases-title">PO Matching Cases</div>
            <div className="summary-row">
              <div className="summary-card">
                <div className="summary-label">Total</div>
                <div className="summary-value">{totalCases}</div>
              </div>
              <div className="summary-card">
                <div className="summary-label">Matched</div>
                <div className="summary-value positive">{matchedCount}</div>
              </div>
              <div className="summary-card">
                <div className="summary-label">Needs review</div>
                <div className="summary-value warning">{reviewCount}</div>
              </div>
              <div className="summary-card">
                <div className="summary-label">Auto approved</div>
                <div className="summary-value accent">{autoApprovedCount}</div>
              </div>
            </div>
            <p className="cases-text">Sample of how cases move through matching.</p>
            <table className="cases-table">
              <thead>
                <tr>
                  <th>Case ID</th>
                  <th>Company</th>
                  <th>Invoice amount</th>
                  <th>Ingested / Matched</th>
                  <th>Status</th>
                  <th>Checks passed</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {mockCases.map((item) => {
                  const checksValue = parseInt(item.checksPassed, 10) || 0
                  const checksClass =
                    checksValue >= 90 ? 'success' : checksValue >= 60 ? 'warning' : 'error'

                  const actionType =
                    item.status === 'Needs review'
                      ? 'review'
                      : item.status === 'Matched'
                        ? 'approve'
                        : 'view'

                  const actionLabel =
                    actionType === 'review' ? 'Review' : actionType === 'approve' ? 'Approve' : 'View'

                  return (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.company}</td>
                      <td>{item.invoiceAmount}</td>
                      <td>
                        {item.ingestedAt} / {item.matchedAt}
                      </td>
                      <td>
                        <span
                          className={[
                            'status-pill',
                            item.status === 'Matched'
                              ? 'matched'
                              : item.status === 'Needs review'
                                ? 'review'
                                : 'auto',
                          ].join(' ')}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <div className="checks-cell">
                          <div className="progress-track">
                            <div
                              className={['progress-bar', checksClass].join(' ')}
                              style={{ width: `${checksValue}%` }}
                            />
                          </div>
                          <span>{item.checksPassed}</span>
                        </div>
                      </td>
                      <td>
                        <button className={['cases-action-btn', actionType].join(' ')}>
                          <span className="icon">
                            {actionType === 'review' ? '!' : actionType === 'approve' ? '✓' : '👁'}
                          </span>
                          <span>{actionLabel}</span>
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <div>
              <span className="chip">Demo only &mdash; no live data</span>
            </div>
          </section>
        </main>
      </div>
    )
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header-title">PO Matching</div>
      </header>
      <main className="app-main">
        <div className="page-header">
          <div>
            <div className="page-title">PO Matching Rules</div>
            <p className="page-subtitle">Set invoice vs PO rules.</p>
          </div>
          <div className="button-row">
            <button className="btn btn-secondary" onClick={handleCancel}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleSaveAndViewCases}>
              Save &amp; View Cases
            </button>
          </div>
        </div>

        <div className="layout-grid">
          <section className="section-card">
            <header className="section-header">
              <div className="section-title">Header-level checks</div>
              <p className="section-helper">Check invoice header vs PO.</p>
            </header>
            <div className="rules-list">
              <div className="rule-row">
                <div className="rule-main">
                  <div className="rule-title">Vendor name (fuzzy match)</div>
                  <p className="rule-description">Vendor name fuzzy matching.</p>
                </div>
                <div className="rule-controls">
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={headerRules.vendorName.enabled}
                      onChange={() => handleHeaderToggle('vendorName')}
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
              </div>

              <div className="rule-row">
                <div className="rule-main">
                  <div className="rule-title">PO number</div>
                  <p className="rule-description">Require matching PO number.</p>
                </div>
                <div className="rule-controls">
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={headerRules.poNumber.enabled}
                      onChange={() => handleHeaderToggle('poNumber')}
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
              </div>

              <div className="rule-row">
                <div className="rule-main">
                  <div className="rule-title">Invoice total amount (within tolerance)</div>
                  <p className="rule-description">Flag total higher than PO.</p>
                </div>
                <div className="rule-controls">
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={headerRules.invoiceTotal.enabled}
                      onChange={() => handleHeaderToggle('invoiceTotal')}
                    />
                    <span className="toggle-slider" />
                  </label>
                  <div className="field-inline">
                    <select
                      className="select"
                      value={headerRules.invoiceTotal.tolerance}
                      disabled={!headerRules.invoiceTotal.enabled}
                      onChange={(e) => handleHeaderToleranceChange('invoiceTotal', e.target.value)}
                    >
                      <option value="1%">1%</option>
                      <option value="2%">2%</option>
                      <option value="5%">5%</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section-card">
            <header className="section-header">
              <div className="section-title">Line-item checks</div>
              <p className="section-helper">Check quantities and prices.</p>
            </header>
            <div className="rules-list">
              <div className="rule-row">
                <div className="rule-main">
                  <div className="rule-title">Quantity</div>
                  <p className="rule-description">Match quantities across 3-way.</p>
                </div>
                <div className="rule-controls">
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={lineItemRules.quantity.enabled}
                      onChange={() => handleLineToggle('quantity')}
                    />
                    <span className="toggle-slider" />
                  </label>
                  <div className="field-inline">
                    <select
                      className="select"
                      value={lineItemRules.quantity.tolerance}
                      disabled={!lineItemRules.quantity.enabled}
                      onChange={(e) => handleLineToleranceChange('quantity', e.target.value)}
                    >
                      <option value="+/-2 units">+/- 2 units</option>
                      <option value="+/-5 units">+/- 5 units</option>
                      <option value="0 units">No difference</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="rule-row">
                <div className="rule-main">
                  <div className="rule-title">Unit price</div>
                  <p className="rule-description">Unit price tolerance range.</p>
                </div>
                <div className="rule-controls">
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={lineItemRules.unitPrice.enabled}
                      onChange={() => handleLineToggle('unitPrice')}
                    />
                    <span className="toggle-slider" />
                  </label>
                  <div className="field-inline">
                    <select
                      className="select"
                      value={lineItemRules.unitPrice.tolerance}
                      disabled={!lineItemRules.unitPrice.enabled}
                      onChange={(e) => handleLineToleranceChange('unitPrice', e.target.value)}
                    >
                      <option value="+/-1%">+/- 1%</option>
                      <option value="+/-2%">+/- 2%</option>
                      <option value="+/-5%">+/- 5%</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="rule-row">
                <div className="rule-main">
                  <div className="rule-title">Missing line item</div>
                  <p className="rule-description">Missing PO line on invoice.</p>
                </div>
                <div className="rule-controls">
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={lineItemRules.missingItem.enabled}
                      onChange={() => handleLineToggle('missingItem')}
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
              </div>

              <div className="rule-row">
                <div className="rule-main">
                  <div className="rule-title">Extra line item</div>
                  <p className="rule-description">Extra invoice lines vs PO.</p>
                </div>
                <div className="rule-controls">
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={lineItemRules.extraItem.enabled}
                      onChange={() => handleLineToggle('extraItem')}
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="layout-grid-full">
          <section className="section-card">
            <header className="section-header">
              <div className="section-title">Auto-approval rules</div>
              <p className="section-helper">When invoices skip review.</p>
            </header>
            <div className="rules-list">
              <div className="rule-row">
                <div className="rule-main">
                  <div className="rule-title">Auto approve matching invoices</div>
                </div>
                <div className="rule-controls">
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={autoApproval.enabled}
                      onChange={handleAutoApprovalToggle}
                    />
                    <span className="toggle-slider" />
                  </label>
                </div>
              </div>
              <div className="rule-row">
                <div className="rule-main">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={autoApproval.amountEnabled}
                      onChange={(e) =>
                        setAutoApproval((prev) => ({
                          ...prev,
                          amountEnabled: e.target.checked,
                        }))
                      }
                      disabled={!autoApproval.enabled}
                    />
                    <span className="rule-title">Invoice amount limit</span>
                  </label>
                </div>
                <div className="rule-controls">
                  <div className="field-inline">
                    <span>Up to</span>
                    <div className="field-inline">
                      <span>$</span>
                      <input
                        type="number"
                        className="text-input"
                        value={autoApproval.amountThreshold}
                        disabled={!autoApproval.enabled || !autoApproval.amountEnabled}
                        onChange={(e) =>
                          setAutoApproval((prev) => ({
                            ...prev,
                            amountThreshold: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="rule-row">
                <div className="rule-main">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={autoApproval.accuracyEnabled}
                      onChange={(e) =>
                        setAutoApproval((prev) => ({
                          ...prev,
                          accuracyEnabled: e.target.checked,
                        }))
                      }
                      disabled={!autoApproval.enabled}
                    />
                    <span className="rule-title">Minimum data accuracy</span>
                  </label>
                </div>
                <div className="rule-controls">
                  <div className="field-inline">
                    <span>At least</span>
                    <div className="field-inline">
                      <input
                        type="number"
                        className="text-input"
                        value={autoApproval.accuracyThreshold}
                        disabled={!autoApproval.enabled || !autoApproval.accuracyEnabled}
                        onChange={(e) =>
                          setAutoApproval((prev) => ({
                            ...prev,
                            accuracyThreshold: e.target.value,
                          }))
                        }
                      />
                      <span>% accuracy</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="footer-row">
              <span className="section-helper">Demo only, not saved.</span>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

export default App
