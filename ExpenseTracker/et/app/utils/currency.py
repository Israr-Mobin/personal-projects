import pycountry
from babel.numbers import get_currency_symbol


def currencies():
    """Get currencies"""
    choices = []
    country_currency_map = {
        "AED": ("AE", "د.إ"), "AFN": ("AF", "؋"), "ALL": ("AL", "L"), 
        "AMD": ("AM", "֏"), "ANG": ("CW", "ƒ"), "AOA": ("AO", "Kz"), 
        "ARS": ("AR", "$"), "AUD": ("AU", "$"), "AWG": ("AW", "ƒ"), 
        "AZN": ("AZ", "₼"), "BAM": ("BA", "KM"), "BBD": ("BB", "$"), 
        "BDT": ("BD", "৳"), "BGN": ("BG", "лв"), "BHD": ("BH", ".د.ب"), 
        "BIF": ("BI", "FBu"), "BMD": ("BM", "$"), "BND": ("BN", "$"), 
        "BOB": ("BO", "Bs."), "BRL": ("BR", "R$"), "BSD": ("BS", "$"), 
        "BTN": ("BT", "Nu."), "BWP": ("BW", "P"), "BYN": ("BY", "Br"), 
        "BZD": ("BZ", "BZ$"), "CAD": ("CA", "$"), "CDF": ("CD", "FC"), 
        "CHF": ("CH", "CHF"), "CLP": ("CL", "$"), "CNY": ("CN", "¥"), 
        "COP": ("CO", "$"), "CRC": ("CR", "₡"), "CUP": ("CU", "$"), 
        "CVE": ("CV", "$"), "CZK": ("CZ", "Kč"), "DJF": ("DJ", "Fdj"), 
        "DKK": ("DK", "kr"), "DOP": ("DO", "RD$"), "DZD": ("DZ", "د.ج"), 
        "EGP": ("EG", "£"), "ERN": ("ER", "Nfk"), "ETB": ("ET", "Br"), 
        "EUR": ("FR", "€"), "FJD": ("FJ", "$"), "FKP": ("FK", "£"), 
        "FOK": ("FO", "kr"), "GBP": ("GB", "£"), "GEL": ("GE", "₾"), 
        "GGP": ("GG", "£"), "GHS": ("GH", "₵"), "GIP": ("GI", "£"), 
        "GMD": ("GM", "D"), "GNF": ("GN", "FG"), "GTQ": ("GT", "Q"), 
        "GYD": ("GY", "$"), "HKD": ("HK", "$"), "HNL": ("HN", "L"), 
        "HRK": ("HR", "kn"), "HTG": ("HT", "G"), "HUF": ("HU", "Ft"), 
        "IDR": ("ID", "Rp"), "IMP": ("IM", "£"), "INR": ("IN", "₹"), 
        "IQD": ("IQ", "ع.د"), "IRR": ("IR", "﷼"), "ISK": ("IS", "kr"), 
        "JEP": ("JE", "£"), "JMD": ("JM", "J$"), "JOD": ("JO", "د.ا"), 
        "JPY": ("JP", "¥"), "KES": ("KE", "KSh"), "KGS": ("KG", "с"), 
        "KHR": ("KH", "៛"), "KID": ("KI", "$"), "KMF": ("KM", "CF"), 
        "KRW": ("KR", "₩"), "KWD": ("KW", "د.ك"), "KYD": ("KY", "$"), 
        "KZT": ("KZ", "₸"), "LAK": ("LA", "₭"), "LBP": ("LB", "ل.ل"), 
        "LKR": ("LK", "Rs"), "LRD": ("LR", "$"), "LSL": ("LS", "L"), 
        "LYD": ("LY", "ل.د"), "MAD": ("MA", "د.م."), "MDL": ("MD", "L"), 
        "MGA": ("MG", "Ar"), "MKD": ("MK", "ден"), "MMK": ("MM", "K"), 
        "MNT": ("MN", "₮"), "MOP": ("MO", "MOP$"), "MRU": ("MR", "UM"), 
        "MUR": ("MU", "₨"), "MVR": ("MV", "Rf"), "MWK": ("MW", "MK"), 
        "MXN": ("MX", "$"), "MYR": ("MY", "RM"), "MZN": ("MZ", "MT"), 
        "NAD": ("NA", "$"), "NGN": ("NG", "₦"), "NIO": ("NI", "C$"), 
        "NOK": ("NO", "kr"), "NPR": ("NP", "₨"), "NZD": ("NZ", "$"), 
        "OMR": ("OM", "ر.ع."), "PAB": ("PA", "B/."), "PEN": ("PE", "S/"), 
        "PGK": ("PG", "K"), "PHP": ("PH", "₱"), "PKR": ("PK", "₨"), 
        "PLN": ("PL", "zł"), "PYG": ("PY", "₲"), "QAR": ("QA", "ر.ق"), 
        "RON": ("RO", "lei"), "RSD": ("RS", "дин"), "RUB": ("RU", "₽"), 
        "RWF": ("RW", "FRw"), "SAR": ("SA", "ر.س"), "SBD": ("SB", "$"), 
        "SCR": ("SC", "₨"), "SDG": ("SD", "ج.س."), "SEK": ("SE", "kr"), 
        "SGD": ("SG", "$"), "SHP": ("SH", "£"), "SLE": ("SL", "Le"), 
        "SLL": ("SL", "Le"), "SOS": ("SO", "S"), "SRD": ("SR", "$"), 
        "SSP": ("SS", "£"), "STN": ("ST", "Db"), "SYP": ("SY", "£"), 
        "SZL": ("SZ", "L"), "THB": ("TH", "฿"), "TJS": ("TJ", "ЅМ"), 
        "TMT": ("TM", "m"), "TND": ("TN", "د.ت"), "TOP": ("TO", "T$"), 
        "TRY": ("TR", "₺"), "TTD": ("TT", "TT$"), "TVD": ("TV", "$"), 
        "TWD": ("TW", "NT$"), "TZS": ("TZ", "TSh"), "UAH": ("UA", "₴"), 
        "UGX": ("UG", "USh"), "USD": ("US", "$"), "UYU": ("UY", "$U"), 
        "UZS": ("UZ", "so'm"), "VES": ("VE", "Bs.S"), "VND": ("VN", "₫"), 
        "VUV": ("VU", "VT"), "WST": ("WS", "WS$"), "XAF": ("CM", "FCFA"), 
        "XCD": ("AG", "$"), "XOF": ("SN", "CFA"), "XPF": ("PF", "₣"), 
        "YER": ("YE", "﷼"), "ZAR": ("ZA", "R"), "ZMW": ("ZM", "ZK"), 
        "ZWL": ("ZW", "$")
    }

    for currency in pycountry.currencies:
        if currency.alpha_3 not in country_currency_map:
            continue

        # Try to find a country that uses this currency
        country_code, symbol = country_currency_map.get(currency.alpha_3, "un")
        lower_country_code = country_code.lower()
        flag_url = f"https://hatscripts.github.io/circle-flags/flags/{lower_country_code}.svg"
        display_text = f'<img src="{flag_url}" width="20" style="vertical-align:-4px;"> {currency.alpha_3} - {currency.name}'
        choices.append((currency.alpha_3, display_text, symbol))

    return choices


if __name__ == "__main__":
    for code, display_text in currencies():
        print(f"{code}: {display_text}")