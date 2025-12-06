
export function getWeekNumber(date) {
    // Returns week number.
    const target = new Date(date);
    const dayNumber = (target.getDay() + 6) % 7; // Convert to Mon- Sun (0-6)
    target.setDate(target.getDate() - dayNumber + 3); // Move to thursday
    const firstThursday = new Date(target.getFullYear(), 0, 4); // Jan 4 is always in week 1
    return 1 + Math.round((target - firstThursday) / (7 * 24 * 3600 * 1000));
}

export function getDateRangeForWeek(year, week) {
    // Returns the range of the week dates.
    
    // Create a date for jan first of the given year.
    const janFirst = new Date(year, 0, 1);

    // Get teh day of the week for jan first.
    const janFirstDay = janFirst.getDay();

    // Calculate the date of the first thursday of the given date.
    let firstThursday;
    if (janFirstDay <= 4) {
        // If Jan first is thursday or before. The first Thursday is Jan 1 + (4 - day)
        firstThursday = new Date(year, 0, 1 + (4 - janFirstDay));
    } else {
        // If Jan first is Friday, Saturday, Sunday. The first Thursday is Jan 1 + (4 - day + 7)
        firstThursday = new Date(year, 0, 1 + (4 - janFirstDay + 7));
    }

    // The start of week1 is Monday before Thursday
    const startOfWeek1 = new Date(firstThursday)
    startOfWeek1.setDate(firstThursday.getDate() - 3);

    // Calculate the start date of the requested week
    const startDate = new Date(startOfWeek1);
    startDate.setDate(startOfWeek1.getDate() + (week - 1) * 7);

    // Calculate the end date of the requested week
    const endDate = new Date(startDate);
    endDate.setDate(startDate.getDate() + 6);

    return [ startDate, endDate ];
}

// Function to format date as string
export function formatDate(date) {
    return date.toLocaleDateString('en-US', { 
        day: 'numeric',
        month: 'long'
    });
}


export function updateSummaryCalc(currentDate, income, expense, total) {
    // Calculate daily averages
    const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
    const dailyIncome = (income / daysInMonth).toFixed(2);
    const dailyExpense = (expense / daysInMonth).toFixed(2);
    const dailyTotal = (total / daysInMonth).toFixed(2);

    return [dailyIncome, dailyExpense, dailyTotal];

}

// MAIN FUNCTIONS
// Update the display with current month
export function updateDisplay(currentView, currentMonth, currentYear, todayDate, selectedDate, selectedYear, updateActiveMonth) {
    const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"];
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    
    if (currentView == 'daily') {
        selectedDate.textContent = `${dayNames[todayDate.getDay()]}, ${todayDate.getDate()} ${monthNames[currentMonth]}`;
    }
    else if (currentView == 'weekly') {
        const weekNumber = getWeekNumber(today);
        let dateRange = getDateRangeForWeek(currentYear, weekNumber);
        selectedDate.textContent = `Week ${weekNumber}, ${formatDate(dateRange.startDate)} - ${formatDate(dateRange.endDate)}`;
    }
    else if (currentView == 'monthly') {
        selectedDate.textContent = `${monthNames[currentMonth]}`;
    }
    else if (currentView == 'yearly') {
        selectedDate.textContent = `${currentYear}`;
    }
    
    selectedYear.textContent = currentYear;
    updateActiveMonth();
}
// Update ative month in the picker
export function updateActiveMonth(monthButtons, currentMonth, selectedYear, currentYear, updateSummary) {
    monthButtons.forEach(button => {
        const monthValue = parseInt(button.getAttribute('data-month'));
        if (monthValue === currentMonth && parseInt(selectedYear.textContent) === currentYear) {
            button.classList.add('active');
            updateSummary();
        }
        else {
            button.classList.remove('active');
            updateSummary();
        }
    });
}