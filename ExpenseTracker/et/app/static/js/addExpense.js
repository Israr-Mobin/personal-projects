document.addEventListener('DOMContentLoaded', () => {
  const incomeBtn = document.getElementById('incomeBtn');
  const expenseBtn = document.getElementById('expenseBtn');
  const toggleBg = document.getElementById('toggleBg');
  const amountDisplay = document.getElementById('amountDisplay');
  
  let currentType = 'expense';

  function setType(type) {
    currentType = type;
    
    if (type === 'income') {
      // Move background to left (assuming left is income in design, right is expense)
      // Actually based on my CSS: 
      // Expense (default) -> Right (pink)
      // Income -> Left (lightgreen/default)
      
      toggleBg.style.transform = 'translateX(0)';
      toggleBg.style.backgroundColor = 'var(--income-color)'; 
      
      incomeBtn.classList.add('active');
      incomeBtn.style.color = '#000000'; // Black text on lightgreen bg
      
      expenseBtn.classList.remove('active');
      expenseBtn.style.color = 'var(--text-muted)';
      
      amountDisplay.classList.remove('expense');
      amountDisplay.classList.add('income');
      
    } else {
      // Expense Mode
      toggleBg.style.transform = 'translateX(100%)'; // Move to right
      toggleBg.style.backgroundColor = 'var(--accent-color)';
      
      expenseBtn.classList.add('active');
      expenseBtn.style.color = '#000000'; // Black text on pink bg
      
      incomeBtn.classList.remove('active');
      incomeBtn.style.color = 'var(--text-muted)';
      
      amountDisplay.classList.remove('income');
      amountDisplay.classList.add('expense');
    }
  }

  incomeBtn.addEventListener('click', () => setType('income'));
  expenseBtn.addEventListener('click', () => setType('expense'));

  // Initialize as expense
  setType(currentType);
  
  // Save Button Interaction
  document.querySelector('.save-btn').addEventListener('click', () => {
    const amount = amountDisplay.innerText;
    const remark = document.querySelector('.remark-input').value;
    console.log('Saving transaction:', { type: currentType, amount, remark });
    alert('Transaction saved! (Check console for details)');
  });
});
