import QtQuick
Item { property var bar: null; property bool opened: true; property var settings: ({}); property var controller: ({ show: function() { opened = true }, hide: function() { opened = false } }); property string moduleName; property string ipcTarget; property bool manageIpc }
