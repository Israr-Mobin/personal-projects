import {updateSummaryCalc, getWeekNumber, getDateRangeForWeek, formatDate} from './helpers.js';

// Elements (DOM)
const viewSelect = $('#viewSelect'); // select2 value to integrat icons into dropdown
const calendarDropDownView = document.getElementById('calendarView');

// Initial date display buttons and navigation
const selectedDisplayDate = document.getElementById('selectedDisplayDate');
const prevDisplayBtn = document.getElementById('prevDisplayBtn');
const nextDisplayBtn = document.getElementById('nextDisplayBtn');

// Drop down buttons and navigation
const selectedDropDownDate = document.getElementById('currentDropDownDate');
const prevDropDownBtn = document.getElementById('prevDropBtn');
const nextDropDownBtn = document.getElementById('nextDropBtn');

// resets a calendar
const resetCalendarBtn = document.getElementById('resetCalendar');

// Elements (View containers)
const dailyView = document.getElementById('dailyView');
const weeklyView = document.getElementById('weeklyView');
const monthlyView = document.getElementById('monthlyView');
const yearlyView = document.getElementById('yearlyView');

// VARIABLES
// Current date tracking
let currentDate = new Date();
let currentView = 'monthly'; // default view

// Get values from database
const income = 1000;
const expense =  800;
const total = income - expense;


// Initialize the calendar
function initCalendar() {
    // Add event listeners
    viewSelect.on('change', handleViewChange); // integrated select2
    prevDisplayBtn.addEventListener('click', handlePrev);
    nextDisplayBtn.addEventListener('click', handleNext);
    prevDropDownBtn.addEventListener('click', handleDropDownPrev);
    nextDropDownBtn.addEventListener('click', handleDropDownNext);
    // Add event listener to calendar icon
    resetCalendarBtn.addEventListener('click', resetToCurrentDate);
    // Show the drop down if clicked 
    selectedDisplayDate.addEventListener('click', function(e) {
        if (currentView !== 'yearly') {
            calendarDropDownView.style.display = calendarDropDownView.style.display === 'block' ? 'none' : 'block';
        }
        e.stopPropagation();
    });

    // Close the dropdown if clicked outside of the dropdown element
    dropdownClosing();
    
    // Initialize the current view
    showCurrentView();
}

function handleViewChange() {
    currentView = viewSelect.val();
    // Close the drop down view
    calendarDropDownView.style.display = 'none';
    // Show current view
    showCurrentView();
}

function showCurrentView() {
    // Hide all views
    dailyView.style.display = 'none';
    weeklyView.style.display = 'none';
    monthlyView.style.display = 'none';
    yearlyView.style.display = 'none';

    // Show the selected view
    if (currentView === 'daily') {
        dailyView.style.display = 'block';
        emptyStateMessage();
        hideAndUnhideDateSelector();
        renderDailyView();
    } else if (currentView === 'weekly') {
        weeklyView.style.display = 'block';
        emptyStateMessage();
        hideAndUnhideDateSelector();
        renderWeeklyView();
    } else if (currentView === 'monthly') {
        monthlyView.style.display = 'block';
        emptyStateMessage();
        hideAndUnhideDateSelector();
        renderMonthlyView();
    } else if (currentView == 'yearly') {
        yearlyView.style.display = 'block';
        emptyStateMessage();
        hideAndUnhideDateSelector();
        renderYearlyView();
    }

    // Update the display of the selected date
    updateDateDisplay();
    updateSummary();
}

// Update the date display based on the current view
function updateDateDisplay() {

    if (currentView === 'daily') {
        selectedDisplayDate.innerHTML = `${currentDate.toLocaleDateString('en-US', {
            weekday: 'long'
        })}<br>${currentDate.toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'short'
        })}`;

        selectedDropDownDate.textContent = currentDate.toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric'
        })
    } else if (currentView === 'weekly') {
        // Get the week number
        const weekNumber = getWeekNumber(currentDate);

        // Get the start of the week and end of the week using helper functions
        const [weekStart, weekEnd] = getDateRangeForWeek(currentDate.getFullYear(), getWeekNumber(currentDate));

        // populate the display with date
        selectedDisplayDate.innerHTML = `Week ${weekNumber}<br>${weekStart.toLocaleDateString('en-US', {
        month: 'short', day: 'numeric'})} - ${weekEnd.toLocaleDateString('en-US', {
        month: 'short', day: 'numeric'
        })}`;
    } else if (currentView === 'monthly') {
        selectedDisplayDate.textContent = currentDate.toLocaleDateString('en-US', {
            month: 'long'
        });

        selectedDropDownDate.textContent = currentDate.toLocaleDateString('en-US', {
            year: 'numeric'
        })
    } else if (currentView === 'yearly') {
        selectedDisplayDate.textContent = currentDate.getFullYear();
    }
}
// Handle previous btns
function handlePrev() {
    if (currentView === 'daily') {
        currentDate.setDate(currentDate.getDate() - 1);
    } else if (currentView === 'weekly') {
        currentDate.setDate(currentDate.getDate() - 7);
    } else if (currentView === 'monthly') {
        currentDate.setMonth(currentDate.getMonth() - 1);
    } else if (currentView === 'yearly') {
        currentDate.setFullYear(currentDate.getFullYear() - 1);
    }
    
    showCurrentView();
}

// Handle next btns
function handleNext() {
    if (currentView === 'daily') {
        currentDate.setDate(currentDate.getDate() + 1);
    } else if (currentView === 'weekly') {
        currentDate.setDate(currentDate.getDate() + 7);
    } else if (currentView === 'monthly') {
        currentDate.setMonth(currentDate.getMonth() + 1);
    } else if (currentView === 'yearly') {
        currentDate.setFullYear(currentDate.getFullYear() + 1);
    }
    
    showCurrentView();
}
// Drop down previous btn
function handleDropDownPrev() {
    if (currentView === 'daily') {
        currentDate.setMonth(currentDate.getMonth() - 1);
    } else if (currentView === 'monthly') {
        currentDate.setFullYear(currentDate.getFullYear() - 1);
    }

    // change the view
    showCurrentView();
}
// Drop Down next btn
function handleDropDownNext() {
    if (currentView === 'daily') {
        currentDate.setMonth(currentDate.getMonth() + 1);
    } else if (currentView === 'monthly') {
        currentDate.setFullYear(currentDate.getFullYear() + 1);
    }

    // change the view
    showCurrentView();
}

// Navigate years in monthly view
function navigateYear(change) {
    currentDate.setFullYear(currentDate.getFullYear() + change);
    selectedDropDownDate.textContent = currentDate.getFullYear();
    renderMonthlyView();
    updateDateDisplay();
}

// Select month
function selectDateValue(value) {
    currentDate.setMonth(value);
    renderMonthlyView();
    updateDateDisplay();
}

// Render daily view
function renderDailyView() {
    // Create weekday headers if they dont exist
    if (document.getElementById('weekdayHeaders').children.length === 0) {
        const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const calendarHeaderContainer = document.getElementById('weekdayHeaders');

        daysOfWeek.forEach(day => {
            const dayElement = document.createElement('div');
            dayElement.className = 'weekday-header';
            dayElement.textContent = day;
            calendarHeaderContainer.appendChild(dayElement);
        });
    }

    // Clear previous days
    const dayGrid = document.getElementById('dayGrid');
    dayGrid.innerHTML = '';

    // Get first day of month and days in month
    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

    const totalDaysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();

    // Add empty cells for days before the first day of the month
    for(let i = 0; i < firstDayOfMonth; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'day-cell-other-month';
        dayGrid.appendChild(emptyCell);
    }

    // Add cells for each day of the month
    for (let i = 1; i <= totalDaysInMonth; i++) {
        const dayCell = document.createElement('div');
        dayCell.className = 'day-cell';
        dayCell.textContent = i;

        // Highlight current day
        if (i === currentDate.getDate()) {

            dayCell.classList.add('current');
        }
        dayGrid.appendChild(dayCell);
    }

    // Clicked day btns
    dayGrid.addEventListener('click', function(e) {
        if (e.target.classList.contains('day-cell')) {
            currentDate.setDate(parseInt(e.target.textContent))
        }
        // Update
        showCurrentView();
    });
}

// Render weekly view
function renderWeeklyView() {
    const weekGrid = document.getElementById('weekGrid');
    weekGrid.innerHTML = '';

    // Create week cells
    const previousWeekCell = document.createElement('div');
    previousWeekCell.className = 'week-cell';
    previousWeekCell.textContent = 'Previous week';
    weekGrid.appendChild(previousWeekCell);

    const currentWeekCell = document.createElement('div');
    currentWeekCell.className = 'week-cell';
    currentWeekCell.textContent = `Current week`;
    weekGrid.appendChild(currentWeekCell);

    const nextWeekCell = document.createElement('div');
    nextWeekCell.className = 'week-cell';
    nextWeekCell.textContent = 'Next week';
    weekGrid.appendChild(nextWeekCell);

    // Get the current date without time
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Calculate the start of the current week (Monday)
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay() + (today.getDay() === 0 ? -6 : 1));
    // Calculate the end of the current week (Sunday)
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);

    // Calculate previous and next week boundaries    
    const prevWeekStart = new Date(startOfWeek);
    prevWeekStart.setDate(startOfWeek.getDate() - 7);
    
    const prevWeekEnd = new Date(endOfWeek);
    prevWeekEnd.setDate(endOfWeek.getDate() - 7);

    const nextWeekStart = new Date(startOfWeek);
    nextWeekStart.setDate(startOfWeek.getDate() + 7);
    
    const nextWeekEnd = new Date(endOfWeek);
    nextWeekEnd.setDate(endOfWeek.getDate() + 7);

    // Highlight current week
    if (currentDate >= prevWeekStart && currentDate <= prevWeekEnd) {
        previousWeekCell.classList.add('current');
    } else if (currentDate >= startOfWeek && currentDate <= endOfWeek) {
        currentWeekCell.classList.add('current');
    } else if (currentDate >= nextWeekStart && currentDate <= nextWeekEnd) {
        nextWeekCell.classList.add('current');
    } 

    // Clicked week btns
    weekGrid.addEventListener('click', function(e) {
        if (e.target.classList.contains('week-cell')) {
            // Navigate weeks
            if (e.target.textContent === 'Previous week') {
                currentDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 7);
            } else if (e.target.textContent === 'Current week') {
                currentDate = new Date(today);
            } else if (e.target.textContent === 'Next week') {
                currentDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 7);
            } 
        }
        // Update
        showCurrentView();
    });
}

// Render monthly view
function renderMonthlyView() {
    // Clear the month grid
    const monthGrid = document.getElementById('monthGrid');
    monthGrid.innerHTML = '';

    // Create a list of months
    const monthsOfYear = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    const dat = currentDate.getMonth();
    monthsOfYear.forEach(month => {
        const monthCell = document.createElement('div');
        monthCell.className = 'month-cell';
        monthCell.textContent = month;

        // Highlight current month
        if (monthsOfYear.indexOf(month) === currentDate.getMonth()) {

            monthCell.classList.add('current');
        } 
        monthGrid.appendChild(monthCell);
    }); 

    // Clicked month name is hightlighted
    monthGrid.addEventListener('click', function(e) {
        if (e.target.classList.contains('month-cell')) {
            currentDate.setMonth(monthsOfYear.indexOf(e.target.textContent));
        }
        // Update
        showCurrentView();
    })
}  

// Render Yearly view
function renderYearlyView() {
    // Grab the income, expense, total values
    const incomeValue = document.querySelector('.income').textContent;
    const expenseValue = document.querySelector('.expense').textContent;
    const totalValue = document.querySelector('.total').textContent;
    const dailyValues = document.querySelectorAll('.daily-average');
    // Get the year grid
    const yearGrid = document.getElementById('yearGrid');
    yearGrid.innerHTML = '';
    // Months in a year
    const monthsOfYear = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

    // Create month name and add it to yearGrid
    monthsOfYear.forEach(month => {
        // Create year cell for months
        const yearCell = document.createElement('div');
        yearCell.className = 'year-cell';

        // Add month name
        const monthName = document.createElement('div');
        monthName.className = 'month-name';
        monthName.textContent = month;
        yearCell.appendChild(monthName);

        // Create metrics(data/numerical data) container
        const metricsContainer = document.createElement('div');
        metricsContainer.className = 'metrics-container';

        // Add arrow metrics and daily values
        metricsContainer.innerHTML = `
        <div class="metric-row">
            <div class="arrow-metric">
            <span class="arrow income">↑</span>
            <span class="value-income">${incomeValue}</span>
            </div>
            <div class="arrow-metric">
            <span class="arrow expense">↓</span>
            <span class="value-expense">${expenseValue}</span>  
            </div>
            <div class="arrow-metric">
            <span class="arrow total">↔</span>
            <span class="value-total">${totalValue}</span>
            </div>
        </div>
        <div class="metric-row">
            <div class="daily-metric">${dailyValues[0].textContent}</div>
            <div class="daily-metric">${dailyValues[1].textContent}</div>
            <div class="daily-metric">${dailyValues[2].textContent}</div>
        </div>
        `;
        yearCell.appendChild(metricsContainer);
        yearGrid.appendChild(yearCell);
    })
}

// Update summary e.g. Income, Expense, Total
function updateSummary() {
    // Update the summary amounts
    document.querySelector('.income').textContent = `$${income}`;
    document.querySelector('.expense').textContent = `$${expense}`;
    document.querySelector('.total').textContent = `$${total}`;
    
    // Calculate the daily averages
    const [dailyIncome, dailyExpense, dailyTotal] = updateSummaryCalc(currentDate, income, expense, total);
    // Update daily averages
    const dailyElements = document.querySelectorAll('.daily-average');
    dailyElements[0].textContent = `~$${dailyIncome} Daily`;
    dailyElements[1].textContent = `~$${dailyExpense} Daily`;
    dailyElements[2].textContent = `~$${dailyTotal} Daily`;
}

// Reset to current date.
function resetToCurrentDate() {
    currentDate.setDate(new Date().getDate());
    currentDate.setMonth(new Date().getMonth());
    currentDate.setFullYear(new Date().getFullYear());

    showCurrentView();
}

// Click outside from dropdown than close the dropdown
function dropdownClosing() {
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.calendar-view') &&
            !e.target.closest('.prev-btn') &&
            !e.target.closest('.next-btn')) {
            calendarDropDownView.style.display = 'none';
        }
    });
}

// Hide the date selector in weekly view
function hideAndUnhideDateSelector() {
    const dateView = document.querySelector('.date-selector');
    if (currentView === 'weekly') {
        dateView.style.display = 'none';
    } else {
        dateView.style.display = 'flex';
    }
}

function emptyStateMessage() {
    const emptyState = document.querySelector('.empty-state');
    if (currentView !== 'yearly') {
        emptyState.style.display = 'block';
    }
    else {
        emptyState.style.display = 'none';
    }
}

// Initialize the calendar when the window loads
window.onload = initCalendar;