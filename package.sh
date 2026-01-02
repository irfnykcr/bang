#!/bin/bash

#
# mostly for testing
#


PACKAGE_NAME="bang_extension"

# remove existing packages
rm -f "$PACKAGE_NAME.zip" "$PACKAGE_NAME.xpi"

# -q = quiet
# -r = recursive
# -x = exclude
zip -q -r "$PACKAGE_NAME.zip" . -x "*.git*" "*.DS_Store*" "package.sh" "web-ext-artifacts/*"

# xpi for firefox
cp "$PACKAGE_NAME.zip" "$PACKAGE_NAME.xpi"

echo "Created $PACKAGE_NAME.zip (for chromium)"
echo "Created $PACKAGE_NAME.xpi (for firefox)"
