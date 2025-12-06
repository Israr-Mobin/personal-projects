$(document).ready(function() {
    function formatIcon(icon) {
        if (!icon.id) return icon.text;
        var $icon = $(
            '<span class="option-with-icon"><i class=" ' + $(icon.element).data('icon') + '"></i> ' + icon.text + '</span>'
        );
        return $icon;
    }

    $('#walletSelect').select2({
        minimumResultsForSearch: -1, // Hide search box
        templateResult: formatIcon,
        templateSelection: formatIcon
        });
    }
);