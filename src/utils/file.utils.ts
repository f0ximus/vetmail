export function downloadDataAsFile(data: string, filename: string, mimeType: string) {
    const blob = new Blob([data], {type: mimeType});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // const downloadJSON = (filename: string, jsonData: any) => {
    //     const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(jsonData, null, 2));
    //     const downloadAnchorNode = document.createElement('a');
    //     downloadAnchorNode.setAttribute("href", dataStr);
    //     downloadAnchorNode.setAttribute("download", filename);
    //     document.body.appendChild(downloadAnchorNode); // required for firefox
    //     downloadAnchorNode.click();
    //     downloadAnchorNode.remove();
    // };
    // downloadJSON("name-form.sealed.json", envelope);
}
