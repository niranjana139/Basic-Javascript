test.only('Drag and Drop Test', async ({page})=>{
    await page.goto("https://demoqa.com/droppable");
    const source = await page.locator('div#draggable');
    const target = await page.locator('div#droppable').nth(0);

    // Perform the drag-and-drop action
    await source.dragTo(target);
   // const target=await page.locator('#droppable');
    //await source.dragTo(target);
    const targetText = await target.textContent();
    expect(targetText).toBe('Dropped!');
    await page.waitForTimeout(30000);
});

