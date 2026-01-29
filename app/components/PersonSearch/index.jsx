import { useState, useEffect } from "react";
import { AutoComplete, Spin } from "antd";
import { useSearchPersonQuery } from "../../store/api/tmdbApi";
import { useTranslation } from "../../i18n/hooks";
import "./personSearch.css";

// Simple debounce hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

/**
 * PersonSearch - Component for searching actors/directors
 * @param {Array} value - Selected person IDs
 * @param {Function} onChange - Callback when selection changes
 * @param {string} placeholder - Placeholder text
 * @param {boolean} multiple - Allow multiple selection
 */
export function PersonSearch({ value = [], onChange, placeholder, multiple = false }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPersons, setSelectedPersons] = useState([]);
  const debouncedQuery = useDebounce(searchQuery, 300);
  const { t } = useTranslation();

  // Search for persons
  const { data, isLoading } = useSearchPersonQuery(
    { query: debouncedQuery.trim(), page: 1 },
    {
      skip: !debouncedQuery || debouncedQuery.trim().length < 2,
    }
  );

  const persons = data?.results || [];

  // Update selected persons when value prop changes
  useEffect(() => {
    if (!value || value.length === 0) {
      setSelectedPersons([]);
    } else if (value.length !== selectedPersons.length || !value.every((id) => selectedPersons.some((p) => p.id === id))) {
      // If value changes, we need to update selectedPersons
      // For simplicity, we'll only sync when value is cleared or when IDs don't match
      // The actual person data will be fetched when user searches
      setSelectedPersons(value.map((id) => ({ id, name: `${t("common.unknown")} ${id}` })));
    }
  }, [value, t]);

  const handleSearch = (searchText) => {
    setSearchQuery(searchText);
  };

  const handleSelect = (personId) => {
    const person = persons.find((p) => p.id === parseInt(personId));
    if (person) {
      if (multiple) {
        const newPersons = [...selectedPersons, person];
        setSelectedPersons(newPersons);
        onChange(newPersons.map((p) => p.id));
        setSearchQuery("");
      } else {
        setSelectedPersons([person]);
        onChange([person.id]);
        setSearchQuery("");
      }
    }
  };

  const handleRemove = (personId) => {
    const newPersons = selectedPersons.filter((p) => p.id !== personId);
    setSelectedPersons(newPersons);
    onChange(newPersons.map((p) => p.id));
  };

  // Build options for AutoComplete
  const options = persons.map((person) => ({
    value: person.id.toString(),
    label: (
      <div className="person-search-option">
        <span>{person.name}</span>
        {person.known_for_department && (
          <span className="person-search-department">{person.known_for_department}</span>
        )}
      </div>
    ),
  }));

  return (
    <div className="person-search-wrapper">
      <AutoComplete
        value={searchQuery}
        options={options}
        onSearch={handleSearch}
        onSelect={handleSelect}
        placeholder={placeholder}
        style={{ width: "100%" }}
        notFoundContent={isLoading ? <Spin size="small" /> : null}
        allowClear
      />
      {multiple && selectedPersons.length > 0 && (
        <div className="person-search-tags">
          {selectedPersons.map((person) => (
            <span key={person.id} className="person-search-tag">
              {person.name}
              <button
                type="button"
                className="person-search-tag-close"
                onClick={() => handleRemove(person.id)}
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
      {!multiple && selectedPersons.length > 0 && (
        <div className="person-search-selected">
          {selectedPersons[0].name}
          <button
            type="button"
            className="person-search-tag-close"
            onClick={() => {
              setSelectedPersons([]);
              onChange([]);
            }}
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
