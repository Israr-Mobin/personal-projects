// EVENT LISTENERS
// Toggle date picker if date display is clicked
dateDisplay.addEventListener('click', function() {
    datePicker.style.display = datePicker.style.display === 'block' ? 'none' : 'block';
});

// Year navigation
prevYearBtn.addEventListener('click', function() {
    currentYear--;
    selectedYear.textContent = currentYear;
    updateActiveMonth();
});
nextYearBtn.addEventListener('click', function() {
    currentYear++;
    selectedYear.textContent = currentYear;
    updateActiveMonth();
});

// Month navigation
prevMonthBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    updateDisplay();
});
nextMonthBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    updateDisplay();
});

// Month slecetion
monthButtons.forEach(button => {
    button.addEventListener('click', function() {
        currentMonth = parseInt(this.getAttribute('data-month'))
        updateDisplay();
        datePicker.style.display = 'none';
    });
})

// Add event listener to calendar icon
resetCalendarBtn.addEventListener('click', resetToCurrentDate);

// event listener for viewSelect
viewSelect.addEventListener('change', function() {
    currentView = this.value;
    updateDisplay();
})

    // Update ative month in the picker
function updateActiveMonth() {
    monthButtons.forEach(button => {
        const monthValue = parseInt(button.getAttribute('data-month'));
        if (monthValue === currentMonth && parseInt(selectedDropDownDate.textContent) === currentYear) {
            button.classList.add('active');
            updateSummary();
        }
        else {
            button.classList.remove('active');
            updateSummary();
        }
    });
}