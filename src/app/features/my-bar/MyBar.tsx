import React, { useEffect, useMemo, useState } from 'react';
import InstallBanner from '../../components/InstallBanner';
import { subscribeStorageBlocked } from '../../storage/db';
import { useBar } from '../../storage/bar';
import { useSettings } from '../../storage/settings';
import BarInventory from './BarInventory';
import BarSettingsPanel from './BarSettingsPanel';
import { type BarCatalogGroup } from '../../config/barConfig';
import { getAllBarTags, getGroupTags } from './myBarUtils';

export default function MyBar() {
  const {
    tags,
    isLoading: barLoading,
    error: barError,
    replaceTags,
    setTag,
  } = useBar();
  const {
    settings,
    isLoading: settingsLoading,
    error: settingsError,
    updateSettings,
  } = useSettings();
  const [storageBlocked, setStorageBlocked] = useState(false);

  useEffect(() => subscribeStorageBlocked(setStorageBlocked), []);

  const owned = useMemo(() => new Set(tags), [tags]);
  const storageReady =
    !barLoading && !settingsLoading && !barError && !settingsError;
  const allBarTags = useMemo(() => getAllBarTags(), []);

  function selectGroup(group: BarCatalogGroup) {
    const next = new Set(tags);
    for (const tag of getGroupTags(group)) {
      next.add(tag);
    }
    void replaceTags([...next]);
  }

  function clearGroup(group: BarCatalogGroup) {
    const next = new Set(tags);
    for (const tag of getGroupTags(group)) {
      next.delete(tag);
    }
    void replaceTags([...next]);
  }

  return (
    <>
      <InstallBanner />

      {storageBlocked && (
        <p className="warning">
          Your bar can’t be saved yet because open tabs are preventing a
          database update. Close all Sidecar tabs, then open this page again.
        </p>
      )}

      <BarSettingsPanel
        // Remount once storage resolves so startExpanded is initial-only
        // (empty bar → open) and later inventory changes cannot reopen it.
        key={storageReady ? 'ready' : 'pending'}
        settings={settings}
        startExpanded={storageReady && owned.size === 0}
        onChange={(partial) => {
          void updateSettings(partial);
        }}
      />

      <BarInventory
        owned={owned}
        onToggle={(tag, checked) => {
          void setTag(tag, checked);
        }}
        onSelectAll={() => {
          void replaceTags(allBarTags);
        }}
        onClearAll={() => {
          void replaceTags([]);
        }}
        onSelectGroup={selectGroup}
        onClearGroup={clearGroup}
      />
    </>
  );
}
