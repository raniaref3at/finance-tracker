

document.addEventListener('DOMContentLoaded', () => {
    loadData();
    initializeApp();
});

function initializeApp() {
    setDefaultDate();
    applyTheme();
    applyLanguage();
    renderAll();
    setupEventListeners();
    populateFilterCategories();
    populateCategoryBudgets();
}

function changeLanguage(lang) {
    data.language = lang;
    document.getElementById('languageSelector').value = lang;
    applyLanguage();
    renderAll();
    saveData();
}

function applyLanguage() {
    const lang = data.language || 'en';
    const isRTL = lang === 'ar';
    
  
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
    document.body.style.direction = isRTL ? 'rtl' : 'ltr';
    

    const langSelector = document.getElementById('languageSelector');
    if (langSelector) {
        langSelector.value = lang;
    }
    updateStaticTranslations();
}

function updateStaticTranslations() {
    
    const navBrand = document.querySelector('.navbar-brand');
    if (navBrand) navBrand.innerHTML = `<i class="bi bi-wallet2 me-2"></i>${t('appName')}`;
    
    const exportBtn = document.querySelector('[onclick="exportReport()"]');
    const printBtn = document.querySelector('[onclick="printStatement()"]');
    if (exportBtn) exportBtn.innerHTML = `<i class="bi bi-download me-1"></i>${t('export')}`;
    if (printBtn) printBtn.innerHTML = `<i class="bi bi-printer me-1"></i>${t('print')}`;
    
    const settingsBtn = document.querySelector('.dropdown-toggle');
    if (settingsBtn) settingsBtn.innerHTML = `<i class="bi bi-gear me-1"></i>${t('settings')}`;
    
    const loadDemoItem = document.querySelector('[onclick="loadDemoData()"]');
    const resetDataItem = document.querySelector('[onclick="resetAllData()"]');
    if (loadDemoItem) loadDemoItem.innerHTML = `<i class="bi bi-database me-2"></i>${t('loadDemoData')}`;
    if (resetDataItem) resetDataItem.innerHTML = `<i class="bi bi-trash me-2"></i>${t('resetAllData')}`;
    
    updateStatsCardLabels();
    updateTransactionFormLabels();
    updateFilterLabels();
    updateSectionHeaders();
    updateModalLabels();
}

function updateStatsCardLabels() {
    const statsCards = document.querySelectorAll('.stat-card');
    if (statsCards.length >= 4) {

        statsCards[0].querySelector('h6').textContent = t('totalIncome');
        statsCards[0].querySelector('small').innerHTML = `<i class="bi bi-graph-up me-1"></i>${t('thisMonth')}`;
        
        statsCards[1].querySelector('h6').textContent = t('totalExpenses');
        statsCards[1].querySelector('small').innerHTML = `<i class="bi bi-graph-down me-1"></i>${t('thisMonth')}`;
        
        statsCards[2].querySelector('h6').textContent = t('currentBalance');
        statsCards[2].querySelector('small').innerHTML = `<i class="bi bi-bank me-1"></i>${t('allAccounts')}`;
        
        statsCards[3].querySelector('h6').textContent = t('totalSavings');
        statsCards[3].querySelector('small').innerHTML = `<i class="bi bi-cash-coin me-1"></i>${t('KeepSaving')}`;
    }
}

function updateTransactionFormLabels() {

    const formHeader = document.querySelector('#transactionForm').closest('.card').querySelector('.card-header h5');
    if (formHeader) formHeader.innerHTML = `<i class="bi bi-plus-circle me-2"></i>${t('addTransaction')}`;
    
    const labels = {
        'transType': t('type'),
        'transAccount': t('account'),
        'transAmount': t('amount'),
        'transCategory': t('category'),
        'transDate': t('date'),
        'transDescription': t('description')
    };
    
    Object.entries(labels).forEach(([id, text]) => {
        const input = document.getElementById(id);
        if (input) {
            const label = input.closest('.mb-3')?.querySelector('.form-label');
            if (label) label.textContent = text;
        }
    });
    
    const descInput = document.getElementById('transDescription');
    if (descInput) descInput.placeholder = t('enterDescription');
    
    const typeSelect = document.getElementById('transType');
    if (typeSelect) {
        typeSelect.options[0].text = t('income');
        typeSelect.options[1].text = t('expense');
    }
    
    const recurringLabel = document.querySelector('label[for="isRecurring"]');
    if (recurringLabel) recurringLabel.innerHTML = `<i class="bi bi-arrow-repeat me-1"></i>${t('recurringTransaction')}`;
    
    const freqSelect = document.getElementById('recurringFrequency');
    if (freqSelect) {
        freqSelect.options[0].text = t('weekly');
        freqSelect.options[1].text = t('monthly');
        freqSelect.options[2].text = t('yearly');
    }
    
    updateCategoryOptions();
    
    const submitBtn = document.querySelector('#transactionForm button[type="submit"]');
    if (submitBtn) submitBtn.innerHTML = `<i class="bi bi-plus-lg me-2"></i>${t('addTransaction')}`;
}

function updateCategoryOptions() {
    const catSelect = document.getElementById('transCategory');
    if (!catSelect) return;
    
    catSelect.innerHTML = `
        <optgroup label="${t('incomeCategories')}">
            <option value="Salary">${t('salary')}</option>
            <option value="Freelance">${t('freelance')}</option>
            <option value="Investments">${t('investments')}</option>
            <option value="Other Income">${t('otherIncome')}</option>
        </optgroup>
        <optgroup label="${t('expenseCategories')}">
            <option value="Food">${t('food')}</option>
            <option value="Transport">${t('transport')}</option>
            <option value="Shopping">${t('shopping')}</option>
            <option value="Bills">${t('bills')}</option>
            <option value="Entertainment">${t('entertainment')}</option>
            <option value="Health">${t('health')}</option>
            <option value="Education">${t('education')}</option>
            <option value="Other Expense">${t('otherExpense')}</option>
        </optgroup>
    `;
}

function updateFilterLabels() {
    const filterHeader = document.querySelector('.filter-section h6');
    if (filterHeader) filterHeader.innerHTML = `<i class="bi bi-funnel me-2"></i>${t('filterTransactions')}`;
    
    const filterCategory = document.getElementById('filterCategory');
    if (filterCategory && filterCategory.options[0]) {
        filterCategory.options[0].text = t('allCategories');
    }
    
    const filterType = document.getElementById('filterType');
    if (filterType) {
        filterType.options[0].text = t('allTypes');
        filterType.options[1].text = t('income');
        filterType.options[2].text = t('expense');
    }
}

function updateSectionHeaders() {

    const transHeader = document.querySelector('#transactionList').closest('.card').querySelector('.card-header h5');
    if (transHeader) transHeader.innerHTML = `<i class="bi bi-list-ul me-2"></i>${t('recentTransactions')}`;
    
    const spendingHeader = document.querySelector('#spendingChart').closest('.card').querySelector('.card-header h5');
    if (spendingHeader) spendingHeader.innerHTML = `<i class="bi bi-bar-chart me-2"></i>${t('monthlySpendingTrends')}`;
    
    const pieHeader = document.querySelector('#pieChart').closest('.card').querySelector('.card-header h5');
    if (pieHeader) pieHeader.innerHTML = `<i class="bi bi-pie-chart me-2"></i>${t('categoryBreakdown')}`;
    
    const budgetHeader = document.querySelector('#budgetProgress').closest('.card').querySelector('.card-header h5');
    if (budgetHeader) budgetHeader.innerHTML = `<i class="bi bi-calculator me-2"></i>${t('budgetPlanner')}`;
    
    const goalsHeader = document.querySelector('#savingsGoals').closest('.card').querySelector('.card-header h5');
    if (goalsHeader) goalsHeader.innerHTML = `<i class="bi bi-trophy me-2"></i>${t('savingsGoals')}`;
    
    const billsHeader = document.querySelector('#billReminders').closest('.card').querySelector('.card-header h5');
    if (billsHeader) billsHeader.innerHTML = `<i class="bi bi-bell me-2"></i>${t('billReminders')}`;
    
    const accountsHeader = document.querySelector('#accountsList').closest('.card').querySelector('.card-header h5');
    if (accountsHeader) accountsHeader.innerHTML = `<i class="bi bi-bank me-2"></i>${t('accounts')}`;
    
    const totalSpentLabel = document.querySelector('.donut-hole .text-muted');
    if (totalSpentLabel) totalSpentLabel.textContent = t('totalSpent');
}

function updateModalLabels() {

    const budgetModalTitle = document.querySelector('#budgetModal .modal-title');
    if (budgetModalTitle) budgetModalTitle.innerHTML = `<i class="bi bi-calculator me-2"></i>${t('setMonthlyBudget')}`;
    
    const totalBudgetLabel = document.querySelector('label[for="totalBudget"]');
    if (totalBudgetLabel) totalBudgetLabel.textContent = t('totalMonthlyBudget');
    
    const catBudgetsHeader = document.querySelector('#budgetModal h6');
    if (catBudgetsHeader) catBudgetsHeader.textContent = t('categoryBudgets');
    
    const goalModalTitle = document.querySelector('#goalModal .modal-title');
    if (goalModalTitle) goalModalTitle.innerHTML = `<i class="bi bi-trophy me-2"></i>${t('addSavingsGoal')}`;
    
    updateModalInputLabels('#goalModal', {
        'goalName': { label: t('goalName'), placeholder: t('goalNamePlaceholder') },
        'goalTarget': { label: t('targetAmount') },
        'goalCurrent': { label: t('currentSaved') },
        'goalDate': { label: t('targetDate') },
        'goalIcon': { label: t('icon') }
    });
    
    const goalIconSelect = document.getElementById('goalIcon');
    if (goalIconSelect) {
        goalIconSelect.innerHTML = `
            <option value="bi-house">${t('house')}</option>
            <option value="bi-car-front">${t('car')}</option>
            <option value="bi-airplane">${t('travel')}</option>
            <option value="bi-mortarboard">${t('educationGoal')}</option>
            <option value="bi-heart">${t('healthGoal')}</option>
            <option value="bi-gift">${t('gift')}</option>
            <option value="bi-shield-check">${t('emergency')}</option>
            <option value="bi-star">${t('other')}</option>
        `;
    }
    
    const billModalTitle = document.querySelector('#billModal .modal-title');
    if (billModalTitle) billModalTitle.innerHTML = `<i class="bi bi-bell me-2"></i>${t('addBillReminder')}`;
    
    updateModalInputLabels('#billModal', {
        'billName': { label: t('billName'), placeholder: t('billNamePlaceholder') },
        'billAmount': { label: t('amount') },
        'billDueDate': { label: t('dueDate') },
        'billCategory': { label: t('category') }
    });
    
    const billRecurringLabel = document.querySelector('label[for="billRecurring"]');
    if (billRecurringLabel) billRecurringLabel.textContent = t('recurringBill');
    
    const billCatSelect = document.getElementById('billCategory');
    if (billCatSelect) {
        billCatSelect.innerHTML = `
            <option value="Bills">${t('billsUtilities')}</option>
            <option value="subscription">${t('subscription')}</option>
            <option value="loan">${t('loanMortgage')}</option>
            <option value="insurance">${t('insurance')}</option>
            <option value="other">${t('other')}</option>
        `;
    }
    
    const accountModalTitle = document.querySelector('#accountModal .modal-title');
    if (accountModalTitle) accountModalTitle.innerHTML = `<i class="bi bi-bank me-2"></i>${t('addAccount')}`;
    
    updateModalInputLabels('#accountModal', {
        'accountName': { label: t('accountName'), placeholder: t('accountNamePlaceholder') },
        'accountType': { label: t('accountType') },
        'accountBalance': { label: t('initialBalance') },
        'accountColor': { label: t('color') }
    });
    
    const accountTypeSelect = document.getElementById('accountType');
    if (accountTypeSelect) {
        accountTypeSelect.innerHTML = `
            <option value="checking">${t('checking')}</option>
            <option value="savings">${t('savings')}</option>
            <option value="credit">${t('creditCard')}</option>
            <option value="cash">${t('cash')}</option>
            <option value="investment">${t('investment')}</option>
        `;
    }
    
    
    document.querySelectorAll('.modal-footer .btn-secondary').forEach(btn => {
        btn.textContent = t('cancel');
    });
    
    const saveBudgetBtn = document.querySelector('[onclick="saveBudget()"]');
    if (saveBudgetBtn) saveBudgetBtn.textContent = t('saveBudget');
    
    const addGoalBtn = document.querySelector('[onclick="addGoal()"]');
    if (addGoalBtn) addGoalBtn.textContent = t('addGoal');
    
    const addBillBtn = document.querySelector('[onclick="addBill()"]');
    if (addBillBtn) addBillBtn.textContent = t('addReminder');
    
    const addAccountBtn = document.querySelector('[onclick="addAccount()"]');
    if (addAccountBtn) addAccountBtn.textContent = t('addAccount');
    
    const saveSavingsBtn = document.querySelector('[onclick="updateSavings()"]');
    if (saveSavingsBtn) saveSavingsBtn.textContent = t('save');
}

function updateModalInputLabels(modalSelector, fields) {
    Object.entries(fields).forEach(([id, config]) => {
        const input = document.getElementById(id);
        if (input) {
            const label = document.querySelector(`${modalSelector} label[for="${id}"], ${modalSelector} .form-label`);
            const container = input.closest('.mb-3');
            if (container) {
                const lbl = container.querySelector('.form-label');
                if (lbl) lbl.textContent = config.label;
            }
            if (config.placeholder) {
                input.placeholder = config.placeholder;
            }
        }
    });
}

function setDefaultDate() {
    document.getElementById('transDate').valueAsDate = new Date();
}

function setupEventListeners() {
    
    document.getElementById('transactionForm').addEventListener('submit', addTransaction);

   
    document.getElementById('isRecurring').addEventListener('change', function() {
        document.getElementById('recurringOptions').classList.toggle('d-none', !this.checked);
    });

    
    document.getElementById('currencySelector').addEventListener('change', function() {
        data.currency = this.value;
        updateCurrencySymbols();
        renderAll();
        saveData();
    });

    
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    
    ['filterStartDate', 'filterEndDate', 'filterCategory', 'filterType'].forEach(id => {
        document.getElementById(id).addEventListener('change', renderTransactions);
    });
}


function toggleTheme() {
    data.theme = data.theme === 'light' ? 'dark' : 'light';
    applyTheme();
    saveData();
}

function applyTheme() {
    document.documentElement.setAttribute('data-theme', data.theme);
    const icon = document.querySelector('#themeToggle i');
    if (icon) {
        icon.className = data.theme === 'light' ? 'bi bi-moon-fill' : 'bi bi-sun-fill';
    }
}

function getCurrencySymbol() {
    return currencySymbols[data.currency] || '$';
}

function formatCurrency(amount) {
    const symbol = getCurrencySymbol();
    return `${symbol}${parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function updateCurrencySymbols() {
    const symbol = getCurrencySymbol();
    document.querySelectorAll('.currency-symbol').forEach(el => {
        el.textContent = symbol;
    });
}


function addTransaction(e) {
    e.preventDefault();
    
    const transaction = {
        id: Date.now(),
        type: document.getElementById('transType').value,
        account: parseInt(document.getElementById('transAccount').value),
        amount: parseFloat(document.getElementById('transAmount').value),
        category: document.getElementById('transCategory').value,
        date: document.getElementById('transDate').value,
        description: document.getElementById('transDescription').value,
        isRecurring: document.getElementById('isRecurring').checked,
        recurringFrequency: document.getElementById('recurringFrequency').value
    };

    data.transactions.unshift(transaction);
    
    const account = data.accounts.find(a => a.id === transaction.account);
    if (account) {
        if (transaction.type === 'income') {
            account.balance += transaction.amount;
        } else {
            account.balance -= transaction.amount;
        }
    }

    saveData();
    renderAll();
    e.target.reset();
    setDefaultDate();

    showToast('Transaction added successfully!', 'success');
}

function deleteTransaction(id) {
    const transaction = data.transactions.find(t => t.id === id);
    if (transaction) {
        const account = data.accounts.find(a => a.id === transaction.account);
        if (account) {
            if (transaction.type === 'income') {
                account.balance -= transaction.amount;
            } else {
                account.balance += transaction.amount;
            }
        }
    }
    data.transactions = data.transactions.filter(t => t.id !== id);
    saveData();
    renderAll();
    showToast('Transaction deleted!', 'danger');
}

function getFilteredTransactions() {
    let filtered = [...data.transactions];
    
    const startDate = document.getElementById('filterStartDate').value;
    const endDate = document.getElementById('filterEndDate').value;
    const category = document.getElementById('filterCategory').value;
    const type = document.getElementById('filterType').value;

    if (startDate) {
        filtered = filtered.filter(t => t.date >= startDate);
    }
    if (endDate) {
        filtered = filtered.filter(t => t.date <= endDate);
    }
    if (category) {
        filtered = filtered.filter(t => t.category === category);
    }
    if (type) {
        filtered = filtered.filter(t => t.type === type);
    }

    return filtered;
}

function clearFilters() {
    document.getElementById('filterStartDate').value = '';
    document.getElementById('filterEndDate').value = '';
    document.getElementById('filterCategory').value = '';
    document.getElementById('filterType').value = '';
    renderTransactions();
}

function addAccount() {
    const account = {
        id: Date.now(),
        name: document.getElementById('accountName').value,
        type: document.getElementById('accountType').value,
        balance: parseFloat(document.getElementById('accountBalance').value) || 0,
        color: document.getElementById('accountColor').value
    };

    data.accounts.push(account);
    saveData();
    renderAll();
    
    bootstrap.Modal.getInstance(document.getElementById('accountModal')).hide();
    document.getElementById('accountForm').reset();
    showToast('Account added successfully!', 'success');
}

function deleteAccount(id) {
    if (data.accounts.length <= 1) {
        showToast('Cannot delete the last account!', 'warning');
        return;
    }
    data.accounts = data.accounts.filter(a => a.id !== id);
    data.transactions = data.transactions.filter(t => t.account !== id);
    if (data.activeAccount === id) {
        data.activeAccount = data.accounts[0].id;
    }
    saveData();
    renderAll();
}

function setActiveAccount(id) {
    data.activeAccount = id;
    saveData();
    renderAll();
}

function addGoal() {
    const goal = {
        id: Date.now(),
        name: document.getElementById('goalName').value,
        target: parseFloat(document.getElementById('goalTarget').value),
        current: parseFloat(document.getElementById('goalCurrent').value) || 0,
        date: document.getElementById('goalDate').value,
        icon: document.getElementById('goalIcon').value
    };

    data.goals.push(goal);
    saveData();
    renderGoals();
    renderStats();
    
    bootstrap.Modal.getInstance(document.getElementById('goalModal')).hide();
    document.getElementById('goalForm').reset();
    showToast('Goal added successfully!', 'success');
}

function updateGoalProgress(id, amount) {
    const goal = data.goals.find(g => g.id === id);
    if (goal) {
        goal.current = Math.min(goal.current + amount, goal.target);
        saveData();
        renderGoals();
        renderStats();
    }
}

function deleteGoal(id) {
    data.goals = data.goals.filter(g => g.id !== id);
    saveData();
    renderGoals();
    renderStats();
}

function addBill() {
    const bill = {
        id: Date.now(),
        name: document.getElementById('billName').value,
        amount: parseFloat(document.getElementById('billAmount').value),
        dueDate: document.getElementById('billDueDate').value,
        category: document.getElementById('billCategory').value,
        isRecurring: document.getElementById('billRecurring').checked,
        isPaid: false
    };

    data.bills.push(bill);
    saveData();
    renderBills();
    
    bootstrap.Modal.getInstance(document.getElementById('billModal')).hide();
    document.getElementById('billForm').reset();
    showToast('Bill reminder added!', 'success');
}

function markBillPaid(id) {
    const bill = data.bills.find(b => b.id === id);
    if (bill) {
        bill.isPaid = true;
        saveData();
        renderBills();
        showToast('Bill marked as paid!', 'success');
    }
}

function deleteBill(id) {
    data.bills = data.bills.filter(b => b.id !== id);
    saveData();
    renderBills();
}

function saveBudget() {
    data.budgets.total = parseFloat(document.getElementById('totalBudget').value) || 0;
    
    document.querySelectorAll('.category-budget-input').forEach(input => {
        const category = input.dataset.category;
        data.budgets.categories[category] = parseFloat(input.value) || 0;
    });

    saveData();
    renderBudgetProgress();
    checkBudgetAlerts();
    
    bootstrap.Modal.getInstance(document.getElementById('budgetModal')).hide();
    showToast('Budget saved!', 'success');
}

function populateCategoryBudgets() {
    const container = document.getElementById('categoryBudgets');
    container.innerHTML = Object.entries(data.budgets.categories).map(([category, amount]) => `
        <div class="mb-2">
            <label class="form-label small">${category}</label>
            <div class="input-group input-group-sm">
                <span class="input-group-text currency-symbol">${getCurrencySymbol()}</span>
                <input type="number" class="form-control category-budget-input" 
                       data-category="${category}" value="${amount}" step="0.01" min="0">
            </div>
        </div>
    `).join('');

    document.getElementById('totalBudget').value = data.budgets.total;
}

function checkBudgetAlerts() {
    const monthlyExpenses = getMonthlyExpenses();
    const alert = document.getElementById('budgetAlert');
    
    if (monthlyExpenses > data.budgets.total && data.budgets.total > 0) {
        const overAmount = monthlyExpenses - data.budgets.total;
        document.getElementById('overBudgetAmount').textContent = formatCurrency(overAmount);
        alert.classList.remove('d-none');
    } else {
        alert.classList.add('d-none');
    }
}

function getMonthlyExpenses() {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return data.transactions
        .filter(t => {
            const transDate = new Date(t.date);
            return t.type === 'expense' && 
                   transDate.getMonth() === currentMonth && 
                   transDate.getFullYear() === currentYear;
        })
        .reduce((sum, t) => sum + t.amount, 0);
}

function renderAll() {
    renderStats();
    renderTransactions();
    renderAccounts();
    renderAccountTabs();
    renderAccountDropdown();
    renderGoals();
    renderBills();
    renderBudgetProgress();
    renderPieChart();
    renderBarChart();
    checkBudgetAlerts();
    updateCurrencySymbols();
    updateStaticTranslations();
}

function renderStats() {
    const income = data.transactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    
    const expenses = data.transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = data.accounts.reduce((sum, a) => sum + a.balance, 0);
    
    const goalSavings = data.goals.reduce((sum, g) => sum + g.current, 0);
    const totalSavings = (data.savings || 0) + goalSavings;

    document.getElementById('totalIncome').textContent = formatCurrency(income);
    document.getElementById('totalExpenses').textContent = formatCurrency(expenses);
    document.getElementById('currentBalance').textContent = formatCurrency(balance);
    document.getElementById('savingsProgress').textContent = formatCurrency(totalSavings);
    
    const savingsInput = document.getElementById('directSavings');
    if (savingsInput) {
        savingsInput.value = data.savings || 0;
    }
}

function renderTransactions() {
    const container = document.getElementById('transactionList');
    const transactions = getFilteredTransactions();
    
    document.getElementById('transactionCount').textContent = `${transactions.length} ${t('transactions')}`;

    if (transactions.length === 0) {
        container.innerHTML = `<p class="text-muted text-center py-5">${t('noTransactionsFound')}</p>`;
        return;
    }

    container.innerHTML = transactions.map(t => {
        const account = data.accounts.find(a => a.id === t.account);
        const icon = categoryIcons[t.category] || 'bi-circle';
        const color = categoryColors[t.category] || '#667eea';
        
        return `
            <div class="transaction-item ${t.type} p-3 d-flex justify-content-between align-items-center">
                <div class="d-flex align-items-center">
                    <div class="category-icon me-3" style="background: ${color}20; color: ${color};">
                        <i class="bi ${icon}"></i>
                    </div>
                    <div>
                        <h6 class="mb-0">${t.description || t.category}</h6>
                        <small class="text-muted">
                            ${t.category} • ${account ? account.name : 'Unknown'} • ${formatDate(t.date)}
                            ${t.isRecurring ? '<i class="bi bi-arrow-repeat recurring-icon ms-1 text-primary"></i>' : ''}
                        </small>
                    </div>
                </div>
                <div class="text-end">
                    <h6 class="mb-0 ${t.type === 'income' ? 'text-success' : 'text-danger'}">
                        ${t.type === 'income' ? '+' : '-'}${formatCurrency(t.amount)}
                    </h6>
                    <button class="btn btn-sm btn-link text-danger p-0 no-print" onclick="deleteTransaction(${t.id})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function renderAccounts() {
    const container = document.getElementById('accountsList');
    
    container.innerHTML = data.accounts.map(account => `
        <div class="d-flex justify-content-between align-items-center p-2 mb-2 rounded" 
             style="background: ${account.color}15; border-left: 4px solid ${account.color};">
            <div>
                <h6 class="mb-0">${account.name}</h6>
                <small class="text-muted text-capitalize">${account.type}</small>
            </div>
            <div class="text-end">
                <h6 class="mb-0 ${account.balance >= 0 ? 'text-success' : 'text-danger'}">
                    ${formatCurrency(account.balance)}
                </h6>
                ${data.accounts.length > 1 ? 
                    `<button class="btn btn-sm btn-link text-danger p-0" onclick="deleteAccount(${account.id})">
                        <i class="bi bi-trash"></i>
                    </button>` : ''}
            </div>
        </div>
    `).join('');
}

function renderAccountTabs() {
    const container = document.getElementById('accountTabs');
    
    container.innerHTML = data.accounts.map(account => `
        <button class="account-tab ${account.id === data.activeAccount ? 'active' : ''}" 
                onclick="setActiveAccount(${account.id})"
                style="border-bottom: 3px solid ${account.color};">
            <i class="bi bi-${account.type === 'credit' ? 'credit-card' : 'bank'} me-2"></i>
            ${account.name}
            <span class="ms-2 badge ${account.balance >= 0 ? 'bg-success' : 'bg-danger'}">
                ${formatCurrency(account.balance)}
            </span>
        </button>
    `).join('');
}

function renderAccountDropdown() {
    const dropdown = document.getElementById('transAccount');
    dropdown.innerHTML = data.accounts.map(account => 
        `<option value="${account.id}">${account.name}</option>`
    ).join('');
}

function renderGoals() {
    const container = document.getElementById('savingsGoals');
    
    if (data.goals.length === 0) {
        container.innerHTML = `<p class="text-muted text-center py-3">${t('noGoals')}</p>`;
        return;
    }

    container.innerHTML = data.goals.map(goal => {
        const percentage = Math.min((goal.current / goal.target) * 100, 100);
        const remaining = goal.target - goal.current;
        
        return `
            <div class="goal-card">
                <div class="d-flex justify-content-between align-items-start mb-2">
                    <div class="d-flex align-items-center">
                        <i class="bi ${goal.icon} fs-4 me-2 text-primary"></i>
                        <div>
                            <h6 class="mb-0">${goal.name}</h6>
                            <small class="text-muted">${t('target')}: ${formatCurrency(goal.target)}</small>
                        </div>
                    </div>
                    <button class="btn btn-sm btn-link text-danger p-0 no-print" onclick="deleteGoal(${goal.id})">
                        <i class="bi bi-x-lg"></i>
                    </button>
                </div>
                <div class="progress mb-2">
                    <div class="progress-bar bg-success" style="width: ${percentage}%"></div>
                </div>
                <div class="d-flex justify-content-between">
                    <small>${formatCurrency(goal.current)} ${t('saved')}</small>
                    <small class="text-muted">${percentage.toFixed(1)}%</small>
                </div>
                ${remaining > 0 ? `
                    <div class="mt-2 no-print">
                        <div class="input-group input-group-sm">
                            <input type="number" class="form-control" id="goalAdd${goal.id}" 
                                   placeholder="${t('addAmount')}" min="0" step="0.01">
                            <button class="btn btn-success" onclick="updateGoalProgress(${goal.id}, parseFloat(document.getElementById('goalAdd${goal.id}').value) || 0)">
                                <i class="bi bi-plus"></i>
                            </button>
                        </div>
                    </div>
                ` : `<span class="badge bg-success mt-2">${t('goalAchieved')}</span>`}
            </div>
        `;
    }).join('');
}

function renderBills() {
    const container = document.getElementById('billReminders');
    const unpaidBills = data.bills.filter(b => !b.isPaid);
    
    if (unpaidBills.length === 0) {
        container.innerHTML = '<p class="text-muted text-center py-3">No pending bills.</p>';
        return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    container.innerHTML = unpaidBills.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)).map(bill => {
        const dueDate = new Date(bill.dueDate);
        const daysUntil = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
        
        let statusClass = '';
        let statusText = '';
        
        if (daysUntil < 0) {
            statusClass = 'overdue';
            statusText = `<span class="badge bg-danger">Overdue by ${Math.abs(daysUntil)} days</span>`;
        } else if (daysUntil <= 7) {
            statusClass = 'due-soon';
            statusText = `<span class="badge bg-warning text-dark">Due in ${daysUntil} days</span>`;
        } else {
            statusText = `<span class="badge bg-secondary">Due in ${daysUntil} days</span>`;
        }

        return `
            <div class="bill-item ${statusClass}">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <h6 class="mb-1">${bill.name}</h6>
                        <p class="mb-1 fw-bold">${formatCurrency(bill.amount)}</p>
                        <small class="text-muted">${formatDate(bill.dueDate)}</small>
                        ${bill.isRecurring ? '<i class="bi bi-arrow-repeat ms-2 text-primary"></i>' : ''}
                    </div>
                    <div class="text-end">
                        ${statusText}
                        <div class="mt-2 no-print">
                            <button class="btn btn-sm btn-success me-1" onclick="markBillPaid(${bill.id})">
                                <i class="bi bi-check"></i>
                            </button>
                            <button class="btn btn-sm btn-outline-danger" onclick="deleteBill(${bill.id})">
                                <i class="bi bi-trash"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderBudgetProgress() {
    const container = document.getElementById('budgetProgress');
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const expensesByCategory = {};
    data.transactions
        .filter(t => {
            const transDate = new Date(t.date);
            return t.type === 'expense' && 
                   transDate.getMonth() === currentMonth && 
                   transDate.getFullYear() === currentYear;
        })
        .forEach(t => {
            expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount;
        });

    const budgetItems = Object.entries(data.budgets.categories).map(([category, budget]) => {
        const spent = expensesByCategory[category] || 0;
        const percentage = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
        const isOver = spent > budget;
        const color = categoryColors[category] || '#667eea';

        return `
            <div class="mb-3">
                <div class="d-flex justify-content-between mb-1">
                    <small class="fw-semibold">${category}</small>
                    <small class="${isOver ? 'text-danger fw-bold' : 'text-muted'}">
                        ${formatCurrency(spent)} / ${formatCurrency(budget)}
                    </small>
                </div>
                <div class="progress">
                    <div class="progress-bar ${isOver ? 'bg-danger' : ''}" 
                         style="width: ${percentage}%; background: ${!isOver ? color : ''}"></div>
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = budgetItems || '<p class="text-muted text-center">No budget set.</p>';
}

function renderPieChart() {
    const expensesByCategory = {};
    data.transactions
        .filter(tr => tr.type === 'expense')
        .forEach(tr => {
            expensesByCategory[tr.category] = (expensesByCategory[tr.category] || 0) + tr.amount;
        });

    const total = Object.values(expensesByCategory).reduce((sum, val) => sum + val, 0);
    document.getElementById('pieChartTotal').textContent = formatCurrency(total);

    if (total === 0) {
        document.getElementById('pieChart').style.background = '#e9ecef';
        document.getElementById('categoryLegend').innerHTML = `<p class="text-muted text-center">${t('noExpenses')}</p>`;
        return;
    }

    
    let currentDeg = 0;
    const gradientParts = [];
    const legendItems = [];

    Object.entries(expensesByCategory).forEach(([category, amount]) => {
        const percentage = (amount / total) * 100;
        const degrees = (percentage / 100) * 360;
        const color = categoryColors[category] || '#667eea';

        gradientParts.push(`${color} ${currentDeg}deg ${currentDeg + degrees}deg`);
        currentDeg += degrees;

        legendItems.push(`
            <div class="legend-item">
                <div class="legend-color" style="background: ${color}"></div>
                <span class="small">${category}</span>
                <span class="ms-auto small fw-bold">${percentage.toFixed(1)}%</span>
            </div>
        `);
    });

    document.getElementById('pieChart').style.background = `conic-gradient(${gradientParts.join(', ')})`;
    document.getElementById('categoryLegend').innerHTML = legendItems.join('');
}

function renderBarChart() {
    const container = document.getElementById('spendingChart');
    const months = [t('jan'), t('feb'), t('mar'), t('apr'), t('may'), t('jun'), 
                    t('jul'), t('aug'), t('sep'), t('oct'), t('nov'), t('dec')];
    const currentYear = new Date().getFullYear();
    
    const monthlyData = {};
    months.forEach((month, index) => {
        monthlyData[index] = { income: 0, expense: 0 };
    });

    data.transactions.forEach(t => {
        const date = new Date(t.date);
        if (date.getFullYear() === currentYear) {
            const month = date.getMonth();
            if (t.type === 'income') {
                monthlyData[month].income += t.amount;
            } else {
                monthlyData[month].expense += t.amount;
            }
        }
    });

    const maxValue = Math.max(
        ...Object.values(monthlyData).map(d => Math.max(d.income, d.expense)),
        100
    );

    const currentMonth = new Date().getMonth();
    const displayMonths = [];
    for (let i = 5; i >= 0; i--) {
        displayMonths.push((currentMonth - i + 12) % 12);
    }

    const barsHTML = displayMonths.map(monthIndex => {
        const monthData = monthlyData[monthIndex];
        const incomeHeight = Math.max((monthData.income / maxValue) * 160, monthData.income > 0 ? 8 : 0);
        const expenseHeight = Math.max((monthData.expense / maxValue) * 160, monthData.expense > 0 ? 8 : 0);

        return `
            <div class="bar-chart-container">
                <div class="bar-group">
                    <div class="bar" style="height: ${incomeHeight}px; background: var(--success-gradient);" title="Income: ${formatCurrency(monthData.income)}">
                        <span class="bar-value text-success">${monthData.income > 0 ? formatCompactCurrency(monthData.income) : ''}</span>
                    </div>
                    <div class="bar" style="height: ${expenseHeight}px; background: var(--danger-gradient);" title="Expense: ${formatCurrency(monthData.expense)}">
                        <span class="bar-value text-danger">${monthData.expense > 0 ? formatCompactCurrency(monthData.expense) : ''}</span>
                    </div>
                </div>
                <span class="bar-label">${months[monthIndex]}</span>
            </div>
        `;
    }).join('');

    container.innerHTML = barsHTML + `
        <div class="bar-chart-legend w-100">
            <div class="bar-chart-legend-item">
                <div class="bar-chart-legend-color" style="background: var(--success-gradient);"></div>
                <span>Income</span>
            </div>
            <div class="bar-chart-legend-item">
                <div class="bar-chart-legend-color" style="background: var(--danger-gradient);"></div>
                <span>Expense</span>
            </div>
        </div>
    `;
}

function formatCompactCurrency(amount) {
    const symbol = getCurrencySymbol();
    if (amount >= 1000000) {
        return `${symbol}${(amount / 1000000).toFixed(1)}M`;
    } else if (amount >= 1000) {
        return `${symbol}${(amount / 1000).toFixed(1)}K`;
    }
    return `${symbol}${amount.toFixed(0)}`;
}


function formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}

function populateFilterCategories() {
    const categories = [...new Set(data.transactions.map(t => t.category))];
    const select = document.getElementById('filterCategory');
    
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        select.appendChild(option);
    });
}

function showToast(message, type = 'success') {
    const toastContainer = document.getElementById('toastContainer') || createToastContainer();
    
    const toast = document.createElement('div');
    toast.className = `alert alert-${type} alert-dismissible fade show`;
    toast.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toastContainer';
    document.body.appendChild(container);
    return container;
}


function exportReport() {
    const report = generateReport();
    const blob = new Blob([report], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finance_report_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Report exported successfully!', 'success');
}

function generateReport() {
    let csv = 'Date,Type,Category,Description,Amount,Account\n';
    
    data.transactions.forEach(t => {
        const account = data.accounts.find(a => a.id === t.account);
        csv += `${t.date},${t.type},${t.category},"${t.description || ''}",${t.amount},${account ? account.name : 'Unknown'}\n`;
    });

    csv += '\n\nSummary\n';
    csv += `Total Income,${data.transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)}\n`;
    csv += `Total Expenses,${data.transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)}\n`;
    csv += `Net Balance,${data.accounts.reduce((s, a) => s + a.balance, 0)}\n`;

    return csv;
}

function printStatement() {
    window.print();
}


function saveData() {
    localStorage.setItem('financeTrackerData', JSON.stringify(data));
}

function loadData() {
    const saved = localStorage.getItem('financeTrackerData');
    if (saved) {
        const parsed = JSON.parse(saved);
        data = { ...data, ...parsed };
        document.getElementById('currencySelector').value = data.currency;
        document.getElementById('languageSelector').value = data.language || 'en';
    }
    
    if (data.savings === undefined) {
        data.savings = 0;
    }
    
    if (data.language === undefined) {
        data.language = 'en';
    }
}




function resetAllData() {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
        localStorage.removeItem('financeTrackerData');
        data = {
            transactions: [],
            accounts: [
                { id: 1, name: 'Main Checking', type: 'checking', balance: 0, color: '#667eea' }
            ],
            goals: [],
            bills: [],
            budgets: {
                total: 0,
                categories: {
                    'Food': 0,
                    'Transport': 0,
                    'Shopping': 0,
                    'Bills': 0,
                    'Entertainment': 0,
                    'Health': 0,
                    'Education': 0,
                    'Other Expense': 0
                }
            },
            savings: 0,
            currency: 'USD',
            activeAccount: 1,
            theme: 'light'
        };
        saveData();
        renderAll();
        showToast('All data has been reset!', 'warning');
    }
}


function updateSavings() {
    const amount = parseFloat(document.getElementById('directSavings').value) || 0;
    data.savings = amount;
    saveData();
    renderStats();
    bootstrap.Modal.getInstance(document.getElementById('savingsModal')).hide();
    showToast('Savings updated!', 'success');
}

let data = {
    transactions: [],
    accounts: [
        { id: 1, name: 'Main Checking', type: 'checking', balance: 0, color: '#667eea' }
    ],
    goals: [],
    bills: [],
    budgets: {
        total: 0,
        categories: {
            'Food': 0,
            'Transport': 0,
            'Shopping':0,
            'Bills': 0,
            'Entertainment': 0,
            'Health': 0,
            'Education': 0,
            'Other Expense': 0
        }
    },
    savings: 0,
    currency: 'USD',
    activeAccount: 1,
    theme: 'light',
    language: 'en'
};


function t(key) {
    const lang = data.language || 'en';
    return translations[lang][key] || translations['en'][key] || key;
}

const currencySymbols = {
    'USD': '$', 'EGP': 'E£'
};

const categoryColors = {
    'Food': '#FF6384', 'Transport': '#36A2EB', 'Shopping': '#FFCE56',
    'Bills': '#4BC0C0', 'Entertainment': '#9966FF', 'Health': '#FF9F40',
    'Education': '#C9CBCF', 'Other Expense': '#7C4DFF', 'Salary': '#38ef7d',
    'Freelance': '#11998e', 'Investments': '#667eea', 'Other Income': '#764ba2'
};

const categoryIcons = {
    'Food': 'bi-cup-hot', 'Transport': 'bi-car-front', 'Shopping': 'bi-bag',
    'Bills': 'bi-receipt', 'Entertainment': 'bi-controller', 'Health': 'bi-heart-pulse',
    'Education': 'bi-book', 'Other Expense': 'bi-three-dots', 'Salary': 'bi-briefcase',
    'Freelance': 'bi-laptop', 'Investments': 'bi-graph-up-arrow', 'Other Income': 'bi-plus-circle'
};

const translations = {
    en: {
        // Navbar
        appName: 'FinanceTracker',
        export: 'Export',
        print: 'Print',
        settings: 'Settings',
        resetAllData: 'Reset All Data',
        
        // Stats Cards
        totalIncome: 'Total Income',
        totalExpenses: 'Total Expenses',
        currentBalance: 'Current Balance',
        totalSavings: 'Total Savings',
        thisMonth: 'This month',
        allAccounts: 'All accounts',
        KeepSaving: 'Keep Saving',
        
        // Budget Alert
        warning: 'Warning!',
        budgetExceeded: 'You have exceeded your monthly budget by',
        
        // Transaction Form
        addTransaction: 'Add Transaction',
        type: 'Type',
        income: 'Income',
        expense: 'Expense',
        account: 'Account',
        amount: 'Amount',
        category: 'Category',
        date: 'Date',
        description: 'Description',
        enterDescription: 'Enter description',
        recurringTransaction: 'Recurring Transaction',
        frequency: 'Frequency',
        weekly: 'Weekly',
        monthly: 'Monthly',
        yearly: 'Yearly',
        
        // Categories
        incomeCategories: 'Income Categories',
        expenseCategories: 'Expense Categories',
        salary: 'Salary',
        freelance: 'Freelance',
        investments: 'Investments',
        otherIncome: 'Other Income',
        food: 'Food & Dining',
        transport: 'Transportation',
        shopping: 'Shopping',
        bills: 'Bills & Utilities',
        entertainment: 'Entertainment',
        health: 'Healthcare',
        education: 'Education',
        otherExpense: 'Other Expense',
        
        // Filters
        filterTransactions: 'Filter Transactions',
        allCategories: 'All Categories',
        allTypes: 'All Types',
        
        // Transaction List
        recentTransactions: 'Recent Transactions',
        transactions: 'transactions',
        noTransactions: 'No transactions yet. Add your first transaction above!',
        noTransactionsFound: 'No transactions found.',
        
        // Charts
        monthlySpendingTrends: 'Monthly Spending Trends',
        categoryBreakdown: 'Category Breakdown',
        totalSpent: 'Total Spent',
        noExpenses: 'No expenses to display.',
        
        // Budget
        budgetPlanner: 'Budget Planner',
        setMonthlyBudget: 'Set Monthly Budget',
        totalMonthlyBudget: 'Total Monthly Budget',
        categoryBudgets: 'Category Budgets',
        noBudget: 'No budget set.',
        
        // Goals
        savingsGoals: 'Savings Goals',
        addSavingsGoal: 'Add Savings Goal',
        goalName: 'Goal Name',
        goalNamePlaceholder: 'e.g., Emergency Fund',
        targetAmount: 'Target Amount',
        currentSaved: 'Current Saved',
        targetDate: 'Target Date',
        icon: 'Icon',
        noGoals: 'No savings goals yet.',
        saved: 'saved',
        goalAchieved: '🎉 Goal Achieved!',
        addAmount: 'Add amount',
        target: 'Target',
        
        // Goal Icons
        house: '🏠 House',
        car: '🚗 Car',
        travel: '✈️ Travel',
        educationGoal: '🎓 Education',
        healthGoal: '❤️ Health',
        gift: '🎁 Gift',
        emergency: '🛡️ Emergency',
        other: '⭐ Other',
        
        // Bills
        billReminders: 'Bill Reminders',
        addBillReminder: 'Add Bill Reminder',
        billName: 'Bill Name',
        billNamePlaceholder: 'e.g., Electric Bill',
        dueDate: 'Due Date',
        recurringBill: 'Recurring Bill',
        noBills: 'No pending bills.',
        overdue: 'Overdue by',
        days: 'days',
        dueIn: 'Due in',
        
        // Bill Categories
        billsUtilities: 'Bills & Utilities',
        subscription: 'Subscription',
        loanMortgage: 'Loan/Mortgage',
        insurance: 'Insurance',
        
        // Accounts
        accounts: 'Accounts',
        addAccount: 'Add Account',
        accountName: 'Account Name',
        accountNamePlaceholder: 'e.g., Main Checking',
        accountType: 'Account Type',
        initialBalance: 'Initial Balance',
        color: 'Color',
        checking: 'Checking',
        savings: 'Savings',
        creditCard: 'Credit Card',
        cash: 'Cash',
        investment: 'Investment',
        
        // Savings Modal
        setYourSavings: 'Set Your Savings',
        savingsInfo: 'Your total savings includes this amount plus any savings from your goals.',
        currentSavingsAmount: 'Current Savings Amount',
        savingsHint: 'Enter your current total savings (bank accounts, cash, etc.)',
        
        // Buttons
        save: 'Save',
        cancel: 'Cancel',
        addGoal: 'Add Goal',
        addReminder: 'Add Reminder',
        saveBudget: 'Save Budget',
        
        // Toasts
        transactionAdded: 'Transaction added successfully!',
        transactionDeleted: 'Transaction deleted!',
        accountAdded: 'Account added successfully!',
        cannotDeleteLastAccount: 'Cannot delete the last account!',
        goalAdded: 'Goal added successfully!',
        billAdded: 'Bill reminder added!',
        billPaid: 'Bill marked as paid!',
        budgetSaved: 'Budget saved!',
        reportExported: 'Report exported successfully!',
        demoDataLoaded: 'Demo data loaded!',
        dataReset: 'All data has been reset!',
        savingsUpdated: 'Savings updated!',
        
        // Confirm
        confirmReset: 'Are you sure you want to reset all data? This cannot be undone.',
        
        // Months
        jan: 'Jan', feb: 'Feb', mar: 'Mar', apr: 'Apr',
        may: 'May', jun: 'Jun', jul: 'Jul', aug: 'Aug',
        sep: 'Sep', oct: 'Oct', nov: 'Nov', dec: 'Dec'
    },
    ar: {
        // Navbar
        appName: 'متتبع المالية ',
        export: 'تصدير',
        print: 'طباعة',
        settings: 'الإعدادات',
        loadDemoData: 'تحميل بيانات تجريبية',
        resetAllData: 'إعادة تعيين كل البيانات',
        
        // Stats Cards
        totalIncome: 'إجمالي الدخل',
        totalExpenses: 'إجمالي المصروفات',
        currentBalance: 'الرصيد الحالي',
        totalSavings: 'إجمالي المدخرات',
        thisMonth: 'هذا الشهر',
        allAccounts: 'جميع الحسابات',
        KeepSaving: 'استمر في الادخار',
        
        // Budget Alert
        warning: 'تحذير!',
        budgetExceeded: 'لقد تجاوزت ميزانيتك الشهرية بمقدار',
        
        // Transaction Form
        addTransaction: 'إضافة معاملة',
        type: 'النوع',
        income: 'دخل',
        expense: 'مصروف',
        account: 'الحساب',
        amount: 'المبلغ',
        category: 'الفئة',
        date: 'التاريخ',
        description: 'الوصف',
        enterDescription: 'أدخل الوصف',
        recurringTransaction: 'معاملة متكررة',
        frequency: 'التكرار',
        weekly: 'أسبوعياً',
        monthly: 'شهرياً',
        yearly: 'سنوياً',
        
        // Categories
        incomeCategories: 'فئات الدخل',
        expenseCategories: 'فئات المصروفات',
        salary: 'الراتب',
        freelance: 'عمل حر',
        investments: 'استثمارات',
        otherIncome: 'دخل آخر',
        food: 'طعام ومشروبات',
        transport: 'مواصلات',
        shopping: 'تسوق',
        bills: 'فواتير وخدمات',
        entertainment: 'ترفيه',
        health: 'رعاية صحية',
        education: 'تعليم',
        otherExpense: 'مصروف آخر',
        
        // Filters
        filterTransactions: 'تصفية المعاملات',
        allCategories: 'جميع الفئات',
        allTypes: 'جميع الأنواع',
        
        // Transaction List
        recentTransactions: 'المعاملات الأخيرة',
        transactions: 'معاملات',
        noTransactions: 'لا توجد معاملات بعد. أضف معاملتك الأولى أعلاه!',
        noTransactionsFound: 'لم يتم العثور على معاملات.',
        
        // Charts
        monthlySpendingTrends: 'اتجاهات الإنفاق الشهري',
        categoryBreakdown: 'تفصيل الفئات',
        totalSpent: 'إجمالي الإنفاق',
        noExpenses: 'لا توجد مصروفات لعرضها.',
        
        // Budget
        budgetPlanner: 'مخطط الميزانية',
        setMonthlyBudget: 'تحديد الميزانية الشهرية',
        totalMonthlyBudget: 'إجمالي الميزانية الشهرية',
        categoryBudgets: 'ميزانيات الفئات',
        noBudget: 'لم يتم تحديد ميزانية.',
        
        // Goals
        savingsGoals: 'أهداف الادخار',
        addSavingsGoal: 'إضافة هدف ادخار',
        goalName: 'اسم الهدف',
        goalNamePlaceholder: 'مثال: صندوق الطوارئ',
        targetAmount: 'المبلغ المستهدف',
        currentSaved: 'المبلغ المدخر حالياً',
        targetDate: 'تاريخ الهدف',
        icon: 'الأيقونة',
        noGoals: 'لا توجد أهداف ادخار بعد.',
        saved: 'مدخر',
        goalAchieved: '🎉 تم تحقيق الهدف!',
        addAmount: 'أضف مبلغ',
        target: 'الهدف',
        
        // Goal Icons
        house: '🏠 منزل',
        car: '🚗 سيارة',
        travel: '✈️ سفر',
        educationGoal: '🎓 تعليم',
        healthGoal: '❤️ صحة',
        gift: '🎁 هدية',
        emergency: '🛡️ طوارئ',
        other: '⭐ آخر',
        
        // Bills
        billReminders: 'تذكيرات الفواتير',
        addBillReminder: 'إضافة تذكير فاتورة',
        billName: 'اسم الفاتورة',
        billNamePlaceholder: 'مثال: فاتورة الكهرباء',
        dueDate: 'تاريخ الاستحقاق',
        recurringBill: 'فاتورة متكررة',
        noBills: 'لا توجد فواتير معلقة.',
        overdue: 'متأخر بـ',
        days: 'أيام',
        dueIn: 'مستحق خلال',
        
        // Bill Categories
        billsUtilities: 'فواتير وخدمات',
        subscription: 'اشتراك',
        loanMortgage: 'قرض/رهن عقاري',
        insurance: 'تأمين',
        
        // Accounts
        accounts: 'الحسابات',
        addAccount: 'إضافة حساب',
        accountName: 'اسم الحساب',
        accountNamePlaceholder: 'مثال: الحساب الجاري',
        accountType: 'نوع الحساب',
        initialBalance: 'الرصيد الأولي',
        color: 'اللون',
        checking: 'جاري',
        savings: 'ادخار',
        creditCard: 'بطاقة ائتمان',
        cash: 'نقدي',
        investment: 'استثمار',
        
        // Savings Modal
        setYourSavings: 'حدد مدخراتك',
        savingsInfo: 'إجمالي مدخراتك يشمل هذا المبلغ بالإضافة إلى مدخرات أهدافك.',
        currentSavingsAmount: 'مبلغ المدخرات الحالي',
        savingsHint: 'أدخل إجمالي مدخراتك الحالية (حسابات بنكية، نقد، إلخ)',
        
        // Buttons
        save: 'حفظ',
        cancel: 'إلغاء',
        addGoal: 'إضافة هدف',
        addReminder: 'إضافة تذكير',
        saveBudget: 'حفظ الميزانية',
        
        // Toasts
        transactionAdded: 'تمت إضافة المعاملة بنجاح!',
        transactionDeleted: 'تم حذف المعاملة!',
        accountAdded: 'تمت إضافة الحساب بنجاح!',
        cannotDeleteLastAccount: 'لا يمكن حذف الحساب الأخير!',
        goalAdded: 'تمت إضافة الهدف بنجاح!',
        billAdded: 'تمت إضافة تذكير الفاتورة!',
        billPaid: 'تم تحديد الفاتورة كمدفوعة!',
        budgetSaved: 'تم حفظ الميزانية!',
        reportExported: 'تم تصدير التقرير بنجاح!',
        demoDataLoaded: 'تم تحميل البيانات التجريبية!',
        dataReset: 'تم إعادة تعيين جميع البيانات!',
        savingsUpdated: 'تم تحديث المدخرات!',
        
        // Confirm
        confirmReset: 'هل أنت متأكد من إعادة تعيين جميع البيانات؟ لا يمكن التراجع عن هذا.',
        
        // Months
        jan: 'يناير', feb: 'فبراير', mar: 'مارس', apr: 'أبريل',
        may: 'مايو', jun: 'يونيو', jul: 'يوليو', aug: 'أغسطس',
        sep: 'سبتمبر', oct: 'أكتوبر', nov: 'نوفمبر', dec: 'ديسمبر'
    }
};
