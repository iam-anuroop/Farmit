#!/bin/bash
# usage: build_page.sh <output.html> <title> <description> <active_page> <body_file>
OUT="$1"; TITLE="$2"; DESC="$3"; ACTIVE="$4"; BODY="$5"

sed "s|__TITLE__|$TITLE|; s|__DESC__|$DESC|" partials/head.html > "$OUT"
cat partials/icons.svg >> "$OUT"
echo "" >> "$OUT"
sed "s|<a href=\"$ACTIVE\">|<a href=\"$ACTIVE\" class=\"active\">|; s|<a href=\"index.html\" class=\"active\">Home</a>|<a href=\"index.html\">Home</a>|" partials/nav.html >> "$OUT"
echo "<main>" >> "$OUT"
cat "$BODY" >> "$OUT"
echo "</main>" >> "$OUT"
cat partials/footer.html >> "$OUT"
cat >> "$OUT" << 'FOOT'

<button class="to-top" aria-label="Back to top"><svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>

<script src="js/main.js"></script>
</body>
</html>
FOOT
echo "Built $OUT"
