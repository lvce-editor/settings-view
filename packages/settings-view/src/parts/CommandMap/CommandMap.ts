import { terminate } from '@lvce-editor/viewlet-registry'
import { clear } from '../Clear/Clear.ts'
import { clearHistory } from '../ClearHistory/ClearHistory.ts'
import * as Create from '../Create/Create.ts'
import * as Diff2 from '../Diff2/Diff2.ts'
import * as Filter from '../Filter/Filter.ts'
import { getComponentState } from '../GetComponentState/GetComponentState.ts'
import { getKeyBindings } from '../GetKeyBindings/GetKeyBindings.ts'
import { getMenuEntries2 } from '../GetMenuEntries2/GetMenuEntries2.ts'
import { getMenuIds } from '../GetMenuIds/GetMenuIds.ts'
import { getName } from '../GetName/GetName.ts'
import { handleClickFilterButton } from '../HandleClickFilterButton/HandleClickFilterButton.ts'
import { handleClickTab } from '../HandleClickTab/HandleClickTab.ts'
import { handleContextMenu } from '../HandleContextMenu/HandleContextMenu.ts'
import { handleInput } from '../HandleInput/HandleInput.ts'
import { handleInputBlur } from '../HandleInputBlur/HandleInputBlur.ts'
import { handleInputFocus } from '../HandleInputFocus/HandleInputFocus.ts'
import { handleMessagePort } from '../HandleMessagePort/HandleMessagePort.ts'
import { handleResizerPointerDown } from '../HandleResizerPointerDown/HandleResizerPointerDown.ts'
import { handleResizerPointerMove } from '../HandleResizerPointerMove/HandleResizerPointerMove.ts'
import { handleResizerPointerUp } from '../HandleResizerPointerUp/HandleResizerPointerUp.ts'
import { handleScroll } from '../HandleScroll/HandleScroll.ts'
import { handleScrollBarPointerCaptureLost } from '../HandleScrollBarPointerCaptureLost/HandleScrollBarPointerCaptureLost.ts'
import { handleScrollBarPointerDown } from '../HandleScrollBarPointerDown/HandleScrollBarPointerDown.ts'
import { handleScrollBarPointerMove } from '../HandleScrollBarPointerMove/HandleScrollBarPointerMove.ts'
import { handleSettingChecked } from '../HandleSettingChecked/HandleSettingChecked.ts'
import { handleSettingInput } from '../HandleSettingInput/HandleSettingInput.ts'
import { handleSettingSelect } from '../HandleSettingSelect/HandleSettingSelect.ts'
import { handleWheel } from '../HandleWheel/HandleWheel.ts'
import * as Initialize from '../Initialize/Initialize.ts'
import * as LoadContent from '../LoadContent/LoadContent.ts'
import { render2 } from '../Render2/Render2.ts'
import { renderActions } from '../RenderActions/RenderActions.ts'
import { renderEventListeners } from '../RenderEventListeners/RenderEventListeners.ts'
import { resetSetting } from '../ResetSetting/ResetSetting.ts'
import * as Resize from '../Resize/Resize.ts'
import { restoreState } from '../RestoreState/RestoreState.ts'
import { saveState } from '../SaveState/SaveState.ts'
import { setComponentState } from '../SetComponentState/SetComponentState.ts'
import { getCommandIds, wrapCommand, wrapGetter } from '../SettingsStates/SettingsStates.ts'
import { useNextSearchValue } from '../UseNextSearchValue/UseNextSearchValue.ts'
import { usePreviousSearchValue } from '../UsePreviousSearchValue/UsePreviousSearchValue.ts'

const handleDirectMessagePort = (port: Parameters<typeof handleMessagePort>[0], setAsRendererProcess = true): Promise<void> =>
  handleMessagePort(port, commandMap, setAsRendererProcess)

export const commandMap = {
  'Initialize.initialize': Initialize.initialize,
  'Settings.clear': wrapCommand(clear),
  'Settings.clearHistory': wrapCommand(clearHistory),
  'Settings.create': Create.create,
  'Settings.diff2': Diff2.diff2,
  'Settings.filterAdvanced': wrapCommand(Filter.filterAdvanced),
  'Settings.filterExperimental': wrapCommand(Filter.filterExperimental),
  'Settings.filterExtensionId': wrapCommand(Filter.filterExtensionId),
  'Settings.filterFeature': wrapCommand(Filter.filterFeature),
  'Settings.filterLanguage': wrapCommand(Filter.filterLanguage),
  'Settings.filterModified': wrapCommand(Filter.filterModified),
  'Settings.filterPreview': wrapCommand(Filter.filterPreview),
  'Settings.filterSettingId': wrapCommand(Filter.filterSettingId),
  'Settings.filterStable': wrapCommand(Filter.filterStable),
  'Settings.filterTag': wrapCommand(Filter.filterTag),
  'Settings.getCommandIds': getCommandIds,
  'Settings.getComponentState': getComponentState,
  'Settings.getKeyBindings': getKeyBindings,
  'Settings.getMenuEntries': wrapGetter(getMenuEntries2),
  'Settings.getMenuIds': getMenuIds,
  'Settings.getName': getName,
  'Settings.handleClickFilterButton': wrapCommand(handleClickFilterButton),
  'Settings.handleClickTab': wrapCommand(handleClickTab),
  'Settings.handleContextMenu': wrapCommand(handleContextMenu),
  'Settings.handleInput': wrapCommand(handleInput),
  'Settings.handleInputBlur': wrapCommand(handleInputBlur),
  'Settings.handleInputFocus': wrapCommand(handleInputFocus),
  'Settings.handleMessagePort': handleDirectMessagePort,
  'Settings.handleResizerPointerDown': wrapCommand(handleResizerPointerDown),
  'Settings.handleResizerPointerMove': wrapCommand(handleResizerPointerMove),
  'Settings.handleResizerPointerUp': wrapCommand(handleResizerPointerUp),
  'Settings.handleScroll': wrapCommand(handleScroll),
  'Settings.handleScrollBarPointerCaptureLost': wrapCommand(handleScrollBarPointerCaptureLost),
  'Settings.handleScrollBarPointerDown': wrapCommand(handleScrollBarPointerDown),
  'Settings.handleScrollBarPointerMove': wrapCommand(handleScrollBarPointerMove),
  'Settings.handleSettingChecked': wrapCommand(handleSettingChecked),
  'Settings.handleSettingInput': wrapCommand(handleSettingInput),
  'Settings.handleSettingSelect': wrapCommand(handleSettingSelect),
  'Settings.handleWheel': wrapCommand(handleWheel),
  'Settings.loadContent': wrapCommand(LoadContent.loadContent),
  'Settings.render2': render2,
  'Settings.renderActions': renderActions,
  'Settings.renderEventListeners': renderEventListeners,
  'Settings.resetSetting': wrapCommand(resetSetting),
  'Settings.resize': wrapCommand(Resize.resize),
  'Settings.restoreState': restoreState,
  'Settings.saveState': wrapGetter(saveState),
  'Settings.setComponentState': setComponentState,
  'Settings.terminate': terminate,
  'Settings.useNextSearchValue': wrapCommand(useNextSearchValue),
  'Settings.usePreviousSearchValue': wrapCommand(usePreviousSearchValue),
}
