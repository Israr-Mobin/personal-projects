// Currency selector inside currency.html icons/images of flags
$(document).ready(function() {
    $('#currency').select2({
        placeholder: "Choose currency",
        templateResult: function (state) {
            if (!state.id) return state.text;
            var flag = $(state.element).data('flag') || '';
            var symbol = $(state.element).data('symbol') || '';
            var $state = $(
                '<span style="display: flex; align-items: center; justify-content: space-between; width: 100%;">' +
                    '<span>' + flag + '</span>' +
                    '<span style="margin-left:auto; font-weight:bold;">' + symbol + '</span>' +
                '</span>'
            );
            return $state;
        },
        templateSelection: function (state) {
            if (!state.id) return state.text;
            var flag = $(state.element).data('flag') || '';
            var symbol = $(state.element).data('symbol') || '';
            var $state = $(
                '<span style="display: flex; align-items: center; justify-content: space-between; width: 100%;">' +
                    '<span>' + flag + '</span>' +
                    '<span style="margin-left:auto; font-weight:bold;">' + symbol + '</span>' +
                '</span>'
            );
            return $state;
        },
        escapeMarkup: function (markup) { return markup; }
    });

    // Placeholder for inside search
    $('#currency').on('select2:open', function() {
        setTimeout(function() {
            $('.select2-search__field').attr('placeholder', ' Search currency');
        }, 0);
    });
});

// View selector inside the index.html for calendar icons/images
$(document).ready(function() {
    // Function to format icons
    function formatIcon(icon) {
        if (!icon.id) return icon.text;
        var $icon = $(
            '<span class="option-with-icon"><i class="fas ' + $(icon.element).data('icon') + '"></i> ' + icon.text + '</span>'
        );
        return $icon;
    }

    // Initialize Select2 with custom templates
    $('#viewSelect').select2({
        ticker: true,
        minimumResultsForSearch: -1, // Hide search box
        templateResult: formatIcon,
        templateSelection: formatIcon
        });
    }
);
