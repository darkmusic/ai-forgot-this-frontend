import TagWidget from "./TagWidget.tsx";
import { Dispatch, SetStateAction, useState } from "react";
import { Tag } from "../../../constants/data/data.ts";
import { TagMatchMode, TagSuggestionScope } from "./TagWidget.tsx";

export interface SearchAndFilterProps {
  searchText: string;
  setSearchText: Dispatch<SetStateAction<string>>;
  selectedTags: Tag[];
  setSelectedTags: Dispatch<SetStateAction<Tag[]>>;
  resultCount: number;
  resultCountLabel?: string;
  tagMatchMode?: TagMatchMode;
  setTagMatchMode?: Dispatch<SetStateAction<TagMatchMode>>;
  availableTags?: Tag[];
  allowTagCreation?: boolean;
  tagPlaceholderText?: string;
  tagSuggestionScope?: TagSuggestionScope;
  disabled?: boolean;
}

const SearchAndFilterWidget = (props: SearchAndFilterProps) => {
  const {
    searchText,
    setSearchText,
    selectedTags,
    setSelectedTags,
    resultCount,
    resultCountLabel = "Results",
    tagMatchMode,
    setTagMatchMode,
    availableTags,
    allowTagCreation = true,
    tagPlaceholderText = "Type to search for tags to filter by...",
    tagSuggestionScope,
    disabled = false,
  } = props;

  // Keep the first character visible while the parent filter is inactive.
  const [pendingCharacter, setPendingCharacter] = useState("");

  const handleSearchChange = (nextValue: string) => {
    const isSingleCharacter = nextValue.length === 1;
    setPendingCharacter(isSingleCharacter ? nextValue : "");
    setSearchText(isSingleCharacter ? "" : nextValue);
  };

  return (
    <table className={"table search-and-filter-widget" + (disabled ? " is-disabled" : "")}>
      <thead>
        <tr>
          <td className="table-header">Search</td>
          <td className="table-header">Filter by tag(s)</td>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>
            <input
              type="text"
              className="search-and-filter-search-input"
              value={searchText || pendingCharacter}
              onChange={(e) => handleSearchChange(e.target.value)}
              disabled={disabled}
            />
          </td>
          <td>
            <TagWidget
              onTagsChange={setSelectedTags}
              selectedTags={selectedTags}
              initialTags={[]}
              allowCreation={allowTagCreation}
              availableTags={availableTags}
              suggestionScope={tagSuggestionScope}
              placeholderText={tagPlaceholderText}
              disabled={disabled}
              showMatchModeToggle={!!setTagMatchMode}
              matchMode={tagMatchMode}
              onMatchModeChange={setTagMatchMode}
              resultCount={resultCount}
              resultCountLabel={resultCountLabel}
            />
          </td>
        </tr>
      </tbody>
    </table>
  );
};

export default SearchAndFilterWidget;
